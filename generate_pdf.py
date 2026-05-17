import asyncio
from playwright.async_api import async_playwright

async def generate_pdf():
    async with async_playwright() as p:
        # Launch browser
        browser = await p.chromium.launch()
        page = await browser.new_page()
        
        # Go to the local HTML file
        await page.goto("file:///d:/WJH/Cosmic Bow/cosmic_bow_manual_new.html")
        
        # Wait for fonts to load
        await page.evaluate("document.fonts.ready")
        
        # Add a small delay to make sure gradients and shadows are fully rendered
        await page.wait_for_timeout(1000)
        
        # Generate PDF with A4 dimensions
        await page.pdf(
            path="d:/WJH/Cosmic Bow/cosmic_bow_manual_new.pdf",
            format="A4",
            print_background=True,
            margin={"top": "0", "right": "0", "bottom": "0", "left": "0"}
        )
        
        await browser.close()
        print("PDF successfully generated at d:/WJH/Cosmic Bow/cosmic_bow_manual_new.pdf")

if __name__ == "__main__":
    asyncio.run(generate_pdf())
