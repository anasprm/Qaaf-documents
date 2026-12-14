from pathlib import Path
from PIL import Image, ImageOps
from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Inches, Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn


PROJECT = Path("/home/anas/workstation-customization/qaaf-documents")
OUT = PROJECT / "client-deliverables/qaaf-website-presentation"
SHOTS = PROJECT / "client-delivery/screenshots"
ASSETS = OUT / "presentation-assets"
ASSETS.mkdir(parents=True, exist_ok=True)

NAVY = "101D2D"
RED = "C8102E"
TEAL = "1D5C63"
GOLD = "C39A6B"
CHARCOAL = "263238"
LIGHT = "F4F6F8"

doc = Document()
section = doc.sections[0]
section.top_margin = Inches(0.62)
section.bottom_margin = Inches(0.62)
section.left_margin = Inches(0.72)
section.right_margin = Inches(0.72)

styles = doc.styles
styles["Normal"].font.name = "Arial"
styles["Normal"].font.size = Pt(9.5)
styles["Normal"].font.color.rgb = RGBColor.from_string(CHARCOAL)
styles["Normal"].paragraph_format.space_after = Pt(5)
styles["Normal"].paragraph_format.line_spacing = 1.12
for name, size, color in [
    ("Title", 30, NAVY),
    ("Heading 1", 21, NAVY),
    ("Heading 2", 14, TEAL),
    ("Heading 3", 11, RED),
]:
    style = styles[name]
    style.font.name = "Arial"
    style.font.size = Pt(size)
    style.font.bold = True
    style.font.color.rgb = RGBColor.from_string(color)
    style.paragraph_format.space_before = Pt(8)
    style.paragraph_format.space_after = Pt(5)


def shade(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), fill)
    tc_pr.append(shd)


def set_margins(cell, top=110, start=120, bottom=110, end=120):
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_mar = tc_pr.first_child_found_in("w:tcMar")
    if tc_mar is None:
        tc_mar = OxmlElement("w:tcMar")
        tc_pr.append(tc_mar)
    for name, value in (("top", top), ("start", start), ("bottom", bottom), ("end", end)):
        node = tc_mar.find(qn(f"w:{name}"))
        if node is None:
            node = OxmlElement(f"w:{name}")
            tc_mar.append(node)
        node.set(qn("w:w"), str(value))
        node.set(qn("w:type"), "dxa")


def page_number(paragraph):
    run = paragraph.add_run()
    begin = OxmlElement("w:fldChar")
    begin.set(qn("w:fldCharType"), "begin")
    text = OxmlElement("w:instrText")
    text.set(qn("xml:space"), "preserve")
    text.text = "PAGE"
    end = OxmlElement("w:fldChar")
    end.set(qn("w:fldCharType"), "end")
    run._r.extend([begin, text, end])


footer = section.footer.paragraphs[0]
footer.alignment = WD_ALIGN_PARAGRAPH.RIGHT
run = footer.add_run("QAAF DOCUMENTS CLEARING SERVICES   |   ")
run.font.name = "Arial"
run.font.size = Pt(8)
run.font.color.rgb = RGBColor.from_string("68768A")
page_number(footer)


def label(text):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(5)
    r = p.add_run(text.upper())
    r.font.size = Pt(8)
    r.font.bold = True
    r.font.color.rgb = RGBColor.from_string(RED)


def heading(text, level=1):
    return doc.add_heading(text, level=level)


def text(text):
    p = doc.add_paragraph()
    p.add_run(text)
    return p


def bullets(items):
    for item in items:
        p = doc.add_paragraph(style="List Bullet")
        p.paragraph_format.space_after = Pt(3)
        p.add_run(item)


def page_break():
    doc.add_page_break()


def make_crop(src, name, width=1440, height=900):
    im = Image.open(src).convert("RGB")
    crop = ImageOps.fit(im, (width, height), method=Image.Resampling.LANCZOS, centering=(0.5, 0.0))
    dest = ASSETS / name
    crop.save(dest, quality=92)
    return dest


used = []


def screenshot(src, title, caption, width=6.5):
    src = Path(src)
    if src not in used:
        used.append(src)
    crop = make_crop(src, src.stem + "-final-crop.jpg")
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(3)
    p.add_run().add_picture(str(crop), width=Inches(width))
    cap = doc.add_paragraph()
    cap.alignment = WD_ALIGN_PARAGRAPH.CENTER
    cap.paragraph_format.space_after = Pt(5)
    r = cap.add_run(title)
    r.bold = True
    r.font.size = Pt(8.5)
    r.font.color.rgb = RGBColor.from_string(NAVY)
    cap.add_run("\n" + caption).font.size = Pt(8)


def card_table(rows, widths=None):
    table = doc.add_table(rows=1, cols=len(rows[0]))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    for i, name in enumerate(rows[0]):
        cell = table.rows[0].cells[i]
        cell.text = name
        shade(cell, NAVY)
        set_margins(cell)
        for run in cell.paragraphs[0].runs:
            run.font.bold = True
            run.font.color.rgb = RGBColor(255, 255, 255)
    for row in rows[1:]:
        cells = table.add_row().cells
        for i, value in enumerate(row):
            cells[i].text = str(value)
            set_margins(cells[i])
            cells[i].vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            if i == 0:
                cells[i].paragraphs[0].runs[0].font.bold = True
    doc.add_paragraph()
    return table


# Cover
cover = doc.add_table(rows=1, cols=1)
cover.alignment = WD_TABLE_ALIGNMENT.CENTER
cell = cover.cell(0, 0)
shade(cell, NAVY)
set_margins(cell, top=320, start=360, bottom=320, end=360)
p = cell.paragraphs[0]
r = p.add_run("CLIENT PRESENTATION")
r.font.size = Pt(9)
r.font.bold = True
r.font.color.rgb = RGBColor.from_string(GOLD)
p = cell.add_paragraph()
p.paragraph_format.space_before = Pt(90)
r = p.add_run("QAAF DOCUMENTS\nCLEARING SERVICES")
r.font.size = Pt(34)
r.font.bold = True
r.font.color.rgb = RGBColor(255, 255, 255)
p = cell.add_paragraph()
r = p.add_run("WEBSITE OVERVIEW & BUSINESS VALUE")
r.font.size = Pt(17)
r.font.bold = True
r.font.color.rgb = RGBColor.from_string("D8E2EC")
p = cell.add_paragraph()
p.paragraph_format.space_before = Pt(14)
r = p.add_run("A detailed presentation of the website experience,\ncustomer-facing features, and business benefits.")
r.font.size = Pt(12)
r.font.color.rgb = RGBColor(255, 255, 255)
p = cell.add_paragraph()
p.paragraph_format.space_before = Pt(28)
r = p.add_run("https://qaafdocuments.vercel.app/")
r.font.size = Pt(11)
r.font.color.rgb = RGBColor(255, 255, 255)
r.underline = True
cover_crop = make_crop(SHOTS/"desktop/home.png", "cover-home-final.jpg", width=1440, height=700)
p = cell.add_paragraph()
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
p.paragraph_format.space_before = Pt(18)
p.add_run().add_picture(str(cover_crop), width=Inches(6.0))
page_break()

# Contents
label("Presentation guide")
heading("Contents")
contents = [
    ("01", "Executive summary"),
    ("02", "The website at a glance"),
    ("03", "Homepage: first impressions"),
    ("04", "Service page: document attestation"),
    ("05", "Service page: business setup"),
    ("06", "Visa and Emirates ID"),
    ("07", "About the business"),
    ("08", "Contact and directions"),
    ("09", "Enquiry form"),
    ("10", "Frequently asked questions"),
    ("11", "English and Arabic experience"),
    ("12", "Customer journey"),
    ("13", "Business benefits"),
    ("14", "Visual website gallery"),
    ("15", "Handover priorities"),
    ("16", "Final summary"),
]
table = doc.add_table(rows=0, cols=2)
table.alignment = WD_TABLE_ALIGNMENT.CENTER
for number, name in contents:
    cells = table.add_row().cells
    cells[0].text = number
    cells[1].text = name
    shade(cells[0], RED)
    shade(cells[1], LIGHT)
    set_margins(cells[0])
    set_margins(cells[1])
    for run in cells[0].paragraphs[0].runs:
        run.font.bold = True
        run.font.color.rgb = RGBColor(255, 255, 255)
    cells[1].paragraphs[0].runs[0].font.bold = True
    cells[1].paragraphs[0].runs[0].font.color.rgb = RGBColor.from_string(NAVY)
page_break()

# 01
label("Section 01")
heading("Executive summary")
text(
    "Qaaf Documents Clearing Services has a dedicated bilingual website that introduces the business, "
    "organises service information and provides clear routes for visitors to make contact. The public "
    "route set includes the homepage, a general services page, visa and Emirates ID information, "
    "business setup, attestation, a Deira centre page, an about page and a contact page. Each area is "
    "also available in Arabic."
)
text(
    "The customer journey begins with a clear introduction and continues through relevant service "
    "pages, supporting information and direct communication. The result is a more complete visitor "
    "experience than a simple brochure: it gives customers a clear place to learn, prepare and contact "
    "the business, while giving Qaaf one consistent destination to share."
)
screenshot(SHOTS/"desktop/home.png", "Homepage", "The main English visitor destination.")
heading("Website roles", 2)
card_table([
    ("Role", "Purpose", "Customer benefit"),
    ("Discover", "Introduce the business", "Immediate context"),
    ("Understand", "Explain services", "Relevant information"),
    ("Prepare", "Support document questions", "More organised enquiries"),
    ("Contact", "Provide direct routes", "Clear next step"),
])
page_break()

# 02
label("Section 02")
heading("The website at a glance")
card_table([
    ("Page", "Primary purpose", "Visitor action"),
    ("Homepage", "Introduce Qaaf", "Explore services or contact"),
    ("Services", "Organise service categories", "Search, review and open a checklist"),
    ("Visa & Emirates ID", "Present a specific service group", "Review details and continue"),
    ("Business setup", "Present a separate business category", "Understand and make an enquiry"),
    ("Attestation", "Present a dedicated attestation page", "Review information and contact"),
    ("Deira centre", "Present office and visit information", "View address, hours and directions"),
    ("About", "Provide business context", "Understand the organisation"),
    ("Contact", "Concentrate communication routes", "Call, message or prepare an enquiry"),
])
screenshot(SHOTS/"desktop/services.png", "Services page", "The general services destination.", 6.35)
page_break()

# 03
label("Section 03")
heading("Homepage: first impressions and navigation")
screenshot(SHOTS/"desktop/home.png", "English homepage", "Navigation, business introduction and primary contact routes.", 6.55)
heading("What it communicates", 2)
text("The homepage provides immediate orientation: the business name, operating location, main service areas and the available ways to make contact.")
heading("Why it matters", 2)
text("Visitors can understand the business before navigating a larger service catalogue. The main navigation keeps service, business setup, office and about information within a short route.")
heading("Business value", 2)
text("The homepage is a central destination for email signatures, social profiles and direct customer links. It presents the business consistently while directing visitors to more detailed pages.")
page_break()

# 04
label("Section 04")
heading("Service page: document attestation")
screenshot(SHOTS/"desktop/attestation.png", "Attestation service page", "A dedicated destination for attestation information.", 6.55)
heading("Purpose", 2)
text("A dedicated attestation page keeps this subject distinct from a general service list. It gives visitors a clear title, supporting detail and a route to continue contact.")
heading("Business value", 2)
text("The page provides a direct reference for a customer asking about attestation and makes it possible to share a service-specific destination.")
heading("Information discipline", 2)
text("The page presents attestation as a clearly defined service category. Government requirements, individual cases and fees remain specific to the applicable transaction.")
page_break()

# 05
label("Section 05")
heading("Service page: business setup")
screenshot(SHOTS/"desktop/business-setup.png", "Business setup service page", "A dedicated destination for business setup information.", 6.55)
heading("Why the dedicated destination is useful", 2)
text("Business setup is separated from typing and attestation categories, giving visitors a clear place to review the service.")
heading("Visitor journey", 2)
text("A visitor can move from general interest to a relevant service description and then to the contact journey without navigating through unrelated information.")
heading("Business value", 2)
text("The category creates a specific, shareable reference for customer conversations while keeping the wider services page organised.")
page_break()

# 06
label("Section 06")
heading("Visa and Emirates ID information")
screenshot(SHOTS/"desktop/visa-emirates-id.png", "Visa and Emirates ID page", "Dedicated information for a high-interest service category.", 6.55)
heading("Information role", 2)
text("This route gives visa and Emirates ID enquiries their own destination. The separate page keeps the subject easy to find and supports a more focused conversation.")
heading("Enquiry support", 2)
text("The page works alongside the general services page, the document checklist and direct communication routes. Together they give a visitor a practical path from interest to enquiry.")
page_break()

# 07
label("Section 07")
heading("About the business")
screenshot(SHOTS/"desktop/about.png", "About page", "Public business context presented in the same visual system.", 6.55)
heading("Purpose", 2)
text("The About page gives visitors context beyond the service list. It provides a consistent place to understand the organisation and the way it presents its work.")
heading("How it supports the journey", 2)
text("A visitor arriving from a social profile or direct message can use this page to understand who they are contacting without leaving the main website.")
page_break()

# 08
label("Section 08")
heading("Contact and directions")
screenshot(SHOTS/"desktop/contact.png", "English contact page", "Office, opening hours, direct contact methods and enquiry form.", 6.55)
heading("Clear contact information", 2)
text("The dedicated contact page brings together the office, telephone, WhatsApp, email and enquiry information in one destination.")
heading("Why separation is useful", 2)
text("Contact information remains easy to find after a visitor has reviewed a service page. The page can also be shared directly when a customer needs the office details.")
heading("Available routes", 2)
bullets([
    "Landline telephone",
    "Mobile and WhatsApp",
    "Email",
    "Office address and map",
    "Opening-hours information",
])
page_break()

# 09
label("Section 09")
heading("Enquiry form")
form_table = doc.add_table(rows=1, cols=2)
form_table.alignment = WD_TABLE_ALIGNMENT.CENTER
for j, (src, title, caption) in enumerate([
    (SHOTS/"desktop/contact-enquiry-form-sample-filled.png", "English enquiry form", "Structured fields in the English layout."),
    (SHOTS/"desktop/contact-enquiry-form-sample-filled-ar.png", "Arabic enquiry form", "Corresponding fields in the Arabic layout."),
]):
    if src not in used:
        used.append(src)
    crop = make_crop(src, src.stem + "-dedicated-final-crop.jpg")
    cell = form_table.rows[0].cells[j]
    set_margins(cell, top=100, start=100, bottom=100, end=100)
    p = cell.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.add_run().add_picture(str(crop), width=Inches(3.25))
    cp = cell.add_paragraph()
    cp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = cp.add_run(title)
    r.bold = True
    r.font.size = Pt(9)
    r.font.color.rgb = RGBColor.from_string(NAVY)
    cp.add_run("\n" + caption).font.size = Pt(8)
heading("Intended purpose", 2)
text("The structured form allows a visitor to provide a name, phone or WhatsApp number, service category, optional visit date and time, and a short message.")
heading("Practical benefit", 2)
text("The form gives the visitor a composed way to describe an enquiry. A named service and requested visit details provide useful context for the next conversation.")
page_break()

# 10
label("Section 10")
heading("Frequently asked questions")
screenshot(SHOTS/"desktop/home-faq-expanded.png", "Expanded FAQ state", "A clear answer displayed within the homepage FAQ area.", 6.55)
heading("Why the feature matters", 2)
text("FAQs give visitors a place to review common questions before direct contact. They make supporting information accessible and help people prepare a more relevant enquiry.")
heading("Customer experience", 2)
text("An expanded answer keeps the information close to the visitor's position on the homepage, without requiring another page or a separate conversation.")
page_break()

# 11
label("Section 11")
heading("English and Arabic experience")
bilingual_table = doc.add_table(rows=1, cols=2)
bilingual_table.alignment = WD_TABLE_ALIGNMENT.CENTER
for j, (src, title, caption) in enumerate([
    (SHOTS/"desktop/home.png", "English homepage", "Left-to-right navigation and presentation."),
    (SHOTS/"desktop/home-ar.png", "Arabic homepage", "Right-to-left navigation and presentation."),
]):
    if src not in used:
        used.append(src)
    crop = make_crop(src, src.stem + "-bilingual-final-crop.jpg")
    cell = bilingual_table.rows[0].cells[j]
    set_margins(cell, top=100, start=100, bottom=100, end=100)
    p = cell.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.add_run().add_picture(str(crop), width=Inches(3.35))
    cp = cell.add_paragraph()
    cp.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = cp.add_run(title)
    r.bold = True
    r.font.size = Pt(9)
    r.font.color.rgb = RGBColor.from_string(NAVY)
    cp.add_run("\n" + caption).font.size = Pt(8)
heading("Bilingual accessibility", 2)
text("English and Arabic destinations make the website usable by a wider audience in Dubai. The Arabic version uses right-to-left document direction and localised navigation.")
heading("Consistent interface", 2)
bullets([
    "Navigation direction",
    "Text and card alignment",
    "Form labels",
    "Service terminology",
    "Mixed Arabic and English information",
])
page_break()

# 12
label("Section 12")
heading("Customer journey")
card_table([
    ("Step", "Stage", "Visitor experience"),
    ("1", "Discover", "The visitor reaches the homepage through a link or direct address."),
    ("2", "Understand", "The homepage introduces Qaaf and the main service areas."),
    ("3", "Explore", "The visitor selects a service or reviews a dedicated page."),
    ("4", "Prepare", "The checklist or FAQ helps organise documents and questions."),
    ("5", "Contact", "The visitor calls, opens WhatsApp or prepares an enquiry."),
])
heading("How the structure supports the journey", 2)
text("The website provides several relevant next steps rather than a single, forced action. A visitor can learn more before calling or continue directly to a telephone or WhatsApp route when ready.")
page_break()

# 13
label("Section 13")
heading("Business benefits")
card_table([
    ("Benefit", "Explanation", "Practical example"),
    ("Professional presence", "A dedicated website provides a shareable destination.", "Use the address in email signatures and social profiles."),
    ("Service clarity", "Dedicated pages make each subject easier to locate.", "Direct a customer to attestation or business setup."),
    ("Information access", "Visitors can review available information.", "A customer can prepare a more relevant question."),
    ("Enquiry organisation", "Structured fields help organise an initial request.", "The selected service provides useful context."),
    ("Bilingual accessibility", "English and Arabic editions serve different visitors.", "Each visitor can use the easier language."),
    ("Consistent presentation", "One website keeps information and contact routes organised.", "A shared link presents one consistent destination."),
])
heading("Commercial context", 2)
text("These benefits reflect the organisational role of the website. The content and interface help customers understand and navigate Qaaf's services; results depend on the business's ongoing use and the nature of each enquiry.")
page_break()

# 14
label("Section 14")
heading("Visual website gallery")
gallery = [
    (SHOTS/"desktop/home.png", "Homepage", "Primary English destination."),
    (SHOTS/"desktop/services.png", "Services", "General service catalogue."),
    (SHOTS/"desktop/visa-emirates-id.png", "Visa & Emirates ID", "Dedicated service route."),
    (SHOTS/"desktop/business-setup.png", "Business setup", "Dedicated business setup route."),
    (SHOTS/"desktop/attestation.png", "Attestation", "Dedicated attestation route."),
    (SHOTS/"desktop/typing-centre-deira.png", "Deira centre", "Local office and visit information."),
    (SHOTS/"desktop/about.png", "About", "Business context."),
    (SHOTS/"desktop/contact.png", "Contact", "Hours, address and enquiry route."),
]
for i in range(0, len(gallery), 4):
    if i > 0:
        page_break()
        label("Visual gallery")
        heading("English website pages")
    batch = gallery[i:i+4]
    table = doc.add_table(rows=2, cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    for j, (src, title, caption) in enumerate(batch):
        if src not in used:
            used.append(src)
        crop = make_crop(src, src.stem + "-large-final-gallery-crop.jpg")
        cell = table.rows[j // 2].cells[j % 2]
        set_margins(cell, top=70, start=70, bottom=70, end=70)
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.add_run().add_picture(str(crop), width=Inches(3.45))
        cp = cell.add_paragraph()
        cp.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = cp.add_run(title)
        r.bold = True
        r.font.size = Pt(9)
        r.font.color.rgb = RGBColor.from_string(NAVY)
        cp.add_run("\n" + caption).font.size = Pt(8)
page_break()

# Arabic, mobile and interactions
label("Visual gallery")
heading("Arabic, mobile and interactive states")
gallery2 = [
    (SHOTS/"desktop/home-ar.png", "Arabic homepage", "RTL Arabic opening view."),
    (SHOTS/"mobile/navigation-menu-open.png", "Mobile navigation", "Expanded mobile menu."),
    (SHOTS/"desktop/services-document-checklist-selected.png", "Document checklist", "Selected service and document state."),
    (SHOTS/"desktop/services-search-visa.png", "Service search", "Visa search filtering."),
    (SHOTS/"desktop/contact-enquiry-form-sample-filled-ar.png", "Arabic enquiry form", "Bilingual form layout."),
    (SHOTS/"ai-assistant/assistant-greeting-desktop.png", "Assistant greeting", "Desktop assistant interface."),
]
for i in range(0, len(gallery2), 2):
    if i > 0:
        page_break()
        label("Visual gallery")
        heading("Arabic, mobile and interactive states")
    batch = gallery2[i:i+2]
    table = doc.add_table(rows=2, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    for j, (src, title, caption) in enumerate(batch):
        if src not in used:
            used.append(src)
        crop = make_crop(src, src.stem + "-large-final-gallery-crop.jpg")
        cell = table.rows[j].cells[0]
        set_margins(cell, top=55, start=55, bottom=55, end=55)
        p = cell.paragraphs[0]
        p.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p.add_run().add_picture(str(crop), width=Inches(5.20))
        cp = cell.add_paragraph()
        cp.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = cp.add_run(title)
        r.bold = True
        r.font.size = Pt(9)
        r.font.color.rgb = RGBColor.from_string(NAVY)
        cp.add_run("\n" + caption).font.size = Pt(8)
page_break()

# 15
label("Section 15")
heading("Handover priorities")
card_table([
    ("Priority", "Purpose", "Presentation outcome"),
    ("Business information", "Keep approved details current", "A consistent public record"),
    ("Service descriptions", "Maintain accurate category information", "Clear visitor guidance"),
    ("Contact routes", "Preserve direct communication options", "A simple enquiry journey"),
    ("Bilingual content", "Maintain aligned English and Arabic information", "A coherent two-language experience"),
    ("Mobile experience", "Preserve responsive layouts", "Consistent access across screen sizes"),
    ("Navigation", "Keep links and calls to action clear", "A reliable visitor journey"),
    ("Deployment ownership", "Retain access to approved accounts", "Controlled future maintenance"),
])
heading("Ongoing presentation", 2)
text("The approved content, screenshots and source project should remain organised as one controlled client handover. This makes future updates, bilingual review and operational maintenance easier to manage.")
page_break()

# 16
label("Section 16")
heading("Final summary")
text(
    "The Qaaf website brings the business identity, service categories, office information and customer "
    "contact routes into a consistent English and Arabic experience. The available presentation shows "
    "a structured website with dedicated service pages, practical document information and clear "
    "navigation for a Dubai-based audience."
)
text(
    "The website gives visitors an organised route from discovery to preparation and contact. Accurate "
    "content and clear communication routes remain central to a professional, useful presentation."
)
heading("Presentation overview", 2)
card_table([
    ("Element", "Role", "Client value"),
    ("Homepage", "Introduce and orient", "Immediate context"),
    ("Service pages", "Explain key categories", "Focused information"),
    ("Checklist", "Support preparation", "More organised enquiries"),
    ("Arabic experience", "Serve Arabic-reading visitors", "Bilingual accessibility"),
    ("Contact page", "Concentrate next steps", "Clear communication routes"),
])
closing = doc.add_table(rows=1, cols=1)
closing.alignment = WD_TABLE_ALIGNMENT.CENTER
closing_cell = closing.cell(0, 0)
shade(closing_cell, LIGHT)
set_margins(closing_cell, top=180, start=180, bottom=180, end=180)
p = closing_cell.paragraphs[0]
p.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = p.add_run("https://qaafdocuments.vercel.app/")
r.font.size = Pt(15)
r.font.bold = True
r.font.color.rgb = RGBColor.from_string(RED)
r.underline = True

doc.core_properties.title = "Qaaf Documents Clearing Services — Website Overview and Business Value"
doc.core_properties.subject = "Client presentation"
doc.core_properties.author = "Digital Agency Client Presentation"

docx_path = OUT / "Qaaf_Documents_Clearing_Services_Website_Presentation.docx"
doc.save(docx_path)
print(docx_path)
print(f"UNIQUE_SCREENSHOT_SOURCES={len(set(used))}")
