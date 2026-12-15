import asyncio
from pathlib import Path
from playwright.async_api import async_playwright, expect

OUT = Path('/tmp/browser/reference-drag')
expect.set_options(timeout=15000)

async def state(row):
    return await row.evaluate("r => {const a=r.querySelector('.crux-reference-track').getAnimations()[0];return {time:a?.currentTime,state:a?.playState,x:new DOMMatrix(getComputedStyle(r.querySelector('.crux-reference-track')).transform).m41}}")

async def moved(row, before, after, delta, tolerance):
    width = await row.evaluate("r=>r.querySelector('.crux-reference-track').scrollWidth/2")
    expected = -((-(before['x'] + delta)) % width)
    assert abs(after['x']-expected)<tolerance,(before,after,expected)

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        for lang, mobile in [('en',False),('de',False),('en',True),('de',True)]:
            ctx = await browser.new_context(viewport={'width':393 if mobile else 1280,'height':852 if mobile else 1800}, has_touch=mobile, is_mobile=mobile)
            page = await ctx.new_page()
            page.on('pageerror', lambda e: print('PAGEERROR', e))
            await page.add_init_script("sessionStorage.setItem('hasSeenLoading','true');localStorage.setItem('i18nextLng','"+lang+"');for(const p of ['analytics','advertising'])localStorage.setItem('cookie_consent_'+p,JSON.stringify({choice:'denied',at:Date.now()}));")
            try:
                await page.goto('http://localhost:8080/',wait_until='domcontentloaded')
                label = 'Client testimonials, row' if lang=='en' else 'Kundenreferenzen, Reihe'
                top = page.get_by_role('region',name=label+' 1.')
                bottom = page.get_by_role('region',name=label+' 2.')
                await expect(top).to_be_attached()
                await top.scroll_into_view_if_needed()
                await expect(top).to_be_visible()
                await page.wait_for_function("document.fonts.status === 'loaded'")
                if not mobile:
                    for row,other in [(top,bottom),(bottom,top)]:
                        await row.scroll_into_view_if_needed()
                        b=await row.bounding_box(); x=b['x']+b['width']/2; y=b['y']+100
                        await page.mouse.move(x,y)
                        await expect(row).not_to_have_attribute('data-dragging','true')
                        assert (await state(row))['state']=='paused'
                        assert (await state(other))['state']=='running'
                        before=await state(row)
                        await page.mouse.down()
                        await expect(row).to_have_attribute('data-dragging','true')
                        await page.mouse.move(x-120,y,steps=8)
                        after=await state(row)
                        await moved(row,before,after,-120,3)
                        await page.mouse.move(x+100,y,steps=8)
                        after2=await state(row)
                        await moved(row,before,after2,100,3)
                        await page.mouse.up()
                        await expect(row).not_to_have_attribute('data-dragging','true')
                        assert (await state(row))['state']=='paused'
                        # Many complete loops in either direction: never leave the duplicated range.
                        await row.evaluate("r=>r.dispatchEvent(new WheelEvent('wheel',{deltaX:50000,cancelable:true}))")
                        s=await state(row)
                        width=await row.evaluate("r=>r.querySelector('.crux-reference-track').scrollWidth/2")
                        assert -width <= s['x'] <= 0
                        await row.evaluate("r=>r.dispatchEvent(new WheelEvent('wheel',{deltaX:-100000,cancelable:true}))")
                        s=await state(row); assert -width <= s['x'] <= 0
                        await page.mouse.move(5,5)
                        await page.wait_for_function("[...document.querySelectorAll('.crux-reference-track')].every(t=>t.getAnimations()[0].playState==='running')")
                    print(lang,'desktop: both directions, independent hover, release/exit resume, loop wrapping passed')
                    await top.focus()
                    await page.keyboard.press('ArrowRight')
                    assert (await state(top))['state']=='paused'
                    await page.keyboard.press('Tab')
                    assert (await state(top))['state']=='running'
                else:
                    cdp=await ctx.new_cdp_session(page)
                    await page.evaluate("window.dragEvents=[];document.addEventListener('pointermove',e=>window.dragEvents.push({x:e.clientX,y:e.clientY,type:e.type}));")
                    for row in [top,bottom]:
                        await row.scroll_into_view_if_needed()
                        b=await row.bounding_box(); x=b['x']+b['width']/2; y=b['y']+100
                        before=await state(row)
                        await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
                        await expect(row).to_have_attribute('data-dragging','true')
                        before=await state(row)
                        for dx in [-20,-60,-120]:
                            await cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x+dx,'y':y}]})
                        await page.wait_for_function('(x)=>window.dragEvents.at(-1)?.x===x',arg=x-120)
                        after=await state(row)
                        await moved(row,before,after,-120,8)
                        await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
                        await expect(row).not_to_have_attribute('data-dragging','true')
                        await page.wait_for_function("[...document.querySelectorAll('.crux-reference-track')].every(t=>t.getAnimations()[0].playState==='running')")
                        # Rightward finger swipe.
                        await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x-100,'y':y}]})
                        before=await state(row)
                        for dx in [20,60,100]:
                            await cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x-100+dx,'y':y}]})
                        await page.wait_for_function('(x)=>window.dragEvents.at(-1)?.x===x',arg=x)
                        after=await state(row); await moved(row,before,after,100,8)
                        await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
                    await top.scroll_into_view_if_needed()
                    b=await top.bounding_box(); x=190; y=b['y']+150
                    start=await page.evaluate('scrollY')
                    await cdp.send('Input.dispatchTouchEvent',{'type':'touchStart','touchPoints':[{'x':x,'y':y}]})
                    for dy in [-20,-60,-120]:
                        await cdp.send('Input.dispatchTouchEvent',{'type':'touchMove','touchPoints':[{'x':x,'y':y+dy}]})
                    await cdp.send('Input.dispatchTouchEvent',{'type':'touchEnd','touchPoints':[]})
                    await page.wait_for_function('(start)=>scrollY>start+30',arg=start)
                    await expect(top).not_to_have_attribute('data-dragging','true')
                    print(lang,'mobile: real touch swipes both ways, automatic resume, vertical page scrolling passed')
                heights=await page.locator('.crux-reference-card').evaluate_all('(cards)=>cards.map(c=>c.getBoundingClientRect().height)')
                assert all(abs(h-(224 if mobile else 213))<1 for h in heights)
                await page.screenshot(path=str(OUT/f'{lang}-{mobile}.png'))
                await page.emulate_media(reduced_motion='reduce')
                await expect(top).to_be_visible()
                assert await page.locator('.crux-reference-track').evaluate_all('(ts)=>ts.every(t=>t.getAnimations().length===0)')
                assert await page.locator('.crux-reference-card:visible').count()==8
                print(lang,mobile,'unchanged heights and static reduced-motion layout passed')
            except Exception:
                print(await page.locator('body').aria_snapshot())
                await page.screenshot(path=str(OUT/'failure.png'))
                raise
            await ctx.close()
        await browser.close()

asyncio.run(main())
