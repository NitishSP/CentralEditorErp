You are a senior full-stack engineer and system designer.

Your task is to build a production-grade frontend-heavy project called:

"School Document Builder (Mini Canva for ERP)"

---

# 🎯 PROJECT GOAL

Build a web application where school administrators can:

1. Design document templates using a drag-and-drop editor (like Canva)
2. Create templates for:

   * ID Cards
   * Report Cards
   * Invoices
   * Certificates
   * Gate Passes
3. Use dynamic data placeholders (e.g., student_name, class, marks)
4. Generate final documents using real data
5. Export documents as PDF or print-ready format

---

# ⚠️ IMPORTANT ARCHITECTURE DECISION

DO NOT build everything using canvas.

Use HYBRID APPROACH:

1. Editor → Canvas-based (React + Konva)
2. Template Storage → JSON
3. Output Renderer → HTML/CSS
4. Export → PDF (via HTML rendering)

Reason:

* Canvas is good for editing
* HTML is best for document layout and printing

---

# 🧱 TECH STACK

Frontend:

* React (Vite or Next.js App Router preferred)
* Konva.js (via react-konva)
* Zustand (state management)
* shadcn (UI styling)

Optional Backend:

* Node.js (Express or NestJS)
* MongoDB (for storing templates)

PDF Generation:

* Puppeteer (preferred) OR html2pdf

---

# 📁 PROJECT INITIALIZATION`

Step 1:

* Initialize project using Vite (React)
* Install dependencies:

  * react-konva
  * konva
  * zustand
  * uuid

Step 2:

* Setup folder structure:

src/
editor/
Canvas.jsx
Toolbar.jsx
Sidebar.jsx
Elements/
TextElement.jsx
ImageElement.jsx
store/
useEditorStore.js
templates/
templateSchema.js
templateService.js
renderer/
HtmlRenderer.jsx
export/
pdfService.js

---

# 🟢 PHASE 1: BASIC CANVAS EDITOR

Build:

* Canvas using react-konva
* Add text element
* Add rectangle element
* Drag, resize, rotate elements

Requirements:

* Each element should be selectable
* Show bounding box on select
* Allow editing properties (text, fontSize)

---

# 🟡 PHASE 2: STATE MANAGEMENT

Use Zustand to manage:

* elements list
* selected element
* actions:

  * addElement
  * updateElement
  * deleteElement
  * selectElement

Ensure:

* No prop drilling
* Clean centralized state

---

# 🔵 PHASE 3: TEMPLATE SYSTEM

Define a JSON schema:

Each element should have:

{
id: string,
type: "text" | "image" | "rect",
x: number,
y: number,
width?: number,
height?: number,
rotation?: number,
text?: string,
field?: string
}

Implement:

* Save template (JSON)
* Load template (JSON → canvas)

---

# 🟣 PHASE 4: DYNAMIC DATA BINDING

Add support for dynamic fields:

Example:
{
text: "Student Name",
field: "student_name"
}

At runtime:

* Replace field with actual data

Input example:
{
student_name: "Nitish Singh",
class: "10th"
}

---

# 🔴 PHASE 5: HTML RENDERER (CRITICAL)

Build a renderer that:

* Takes template JSON
* Takes data object
* Generates HTML layout

Important:

* DO NOT render using canvas here
* Use absolute positioned divs
* Convert canvas coordinates → CSS styles

Support:

* text rendering
* images
* dynamic values

---

# ⚫ PHASE 6: PDF EXPORT

Implement:

Option 1:

* Render HTML
* Convert to PDF using Puppeteer (recommended)

Option 2:

* Use html2pdf for frontend-only

Ensure:

* A4 support
* Print-friendly layout

---

# 🧪 PHASE 7: MULTIPLE DOCUMENT TYPES

Create templates for:

1. ID Card
2. Report Card
3. Invoice

Special Note:

* Report card may contain tables → handle in HTML renderer, not canvas

---

# ⚠️ IMPORTANT CONSTRAINTS

* DO NOT hardcode any template
* EVERYTHING must be driven by JSON
* Separate editor logic from renderer logic
* Keep system scalable and reusable
* Avoid tight coupling between UI and data

---

# 💡 ADVANCED FEATURES (IF TIME PERMITS)

* Undo / Redo
* Zoom in/out
* Snap to grid
* Drag from sidebar
* Image upload support
* Template preview mode

---

# 🧠 EXPECTED OUTCOME

By the end, the system should:

1. Allow creating templates visually
2. Save templates as JSON
3. Inject dynamic data
4. Generate HTML documents
5. Export as PDF

---

# 📌 CODING STYLE

* Use functional components
* Keep components small and reusable
* Follow clean architecture
* Use meaningful variable names
* Add comments for complex logic

---

# 🚀 EXECUTION STRATEGY

Implement step-by-step:

1. Start with basic canvas
2. Then state management
3. Then template system
4. Then renderer
5. Then export

Do NOT jump ahead.

---

Now start implementing Phase 1 and explain your approach before writing code.
