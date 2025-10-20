# Rent Receipt Generator - Graded Lab 02

## Project Overview

A modern, minimalistic rent receipt application with a typewriter-style black and white design. This single-page application allows property managers and tenants to generate professional, printable rent receipts.

## 🎯 Lab Objectives Completed

✅ **Semantic HTML5** - Proper use of semantic tags (`<main>`, `<section>`, `<aside>`, `<form>`, etc.)  
✅ **CSS3 Styling** - Box model, Flexbox, Grid, animations, and transitions  
✅ **Google Fonts** - Special Elite (typewriter) and Courier Prime fonts  
✅ **Material Icons** - Contemporary icon set for UI elements  
✅ **Responsive Design** - Works on desktop, tablet, and mobile devices  
✅ **Form Validation** - HTML5 validation with proper attributes  
✅ **Simple JavaScript** - Button click alerts as required  
✅ **Print Functionality** - Clean, printable receipt output  
✅ **Documentation** - Complete form controls specification

## 📁 File Structure

```
.
├── Assets/                       # Assets folder
├── Codes/                        # Source code files
|    ├── index.html                    # Main HTML structure
|    ├── script.js                     # JavaScript functionality
|    ├── styles.css                    # All CSS styling and animations
|    └── styles.optimized.css          # Minified CSS for performance
├── Documentation/                # Documentation files
|    ├── currentFormControlsref.txt   # Quick reference guide
|    ├── formDocumentation.md         # Detailed form documentation
|    ├── futurecontrolsref.txt        # Future form controls reference
|    └── futureFormDocumentation.md   # Future form documentation
|
├── README.md                     # This README file
└── Rubric/                       # Lab rubric/requirements
       └── GradedLab 2-V2.pdf        # Graded Lab 02 rubric
```

## 🚀 How to Use

### Opening the Application

1. Open `index.html` in a modern web browser (Chrome, Firefox, Safari, or Edge)
2. The page will load with a two-column layout (form on left, receipt preview on right)

### Generating a Receipt

1. Fill in all required fields (marked with asterisk in validation):
   - Tenant Name
   - Property Address
   - Rent Amount
   - Payment Date (defaults to today)
   - Payment Method (select from dropdown)
   - Landlord/Property Manager
2. Optionally fill in:
   - Unit Number
   - Additional Notes
3. Click the **"Generate Receipt"** button
   - An alert will show "Generate Receipt"
   - The receipt will appear on the right side
4. Click the **"Print"** button to print
   - An alert will show "Print"
   - Browser print dialog will open

## 🎨 Design Features

### Color Scheme

- **Black & White Minimalist**: Professional, clean, and print-friendly
- **Primary Color**: Pure black (#000000)
- **Background**: Light gray gradient (#f5f5f5)

### Typography

- **Headings**: Special Elite (Google Font - Typewriter style)
- **Body Text**: Courier Prime (Google Font - Monospace)
- **Style**: Retro typewriter aesthetic with modern touches

### Animations

- **Page Load**: Smooth fade-in animations
- **Form Panel**: Slides in from left
- **Receipt Panel**: Slides in from right
- **Buttons**: Ripple effect on hover
- **Receipt Header**: Typewriter animation effect
- **Form Fields**: Focus animations with shadow

### Responsive Breakpoints

- **Desktop**: > 1024px (2-column layout)
- **Tablet**: 768px - 1024px (1-column layout)
- **Mobile**: < 768px (compact layout, stacked buttons)
- **Small Mobile**: < 480px (reduced font sizes)

## 📋 Form Controls

### Required Fields

| Field            | Type   | Max Length | Validation              |
| ---------------- | ------ | ---------- | ----------------------- |
| Tenant Name      | Text   | 100        | Letters and spaces only |
| Property Address | Text   | 200        | Any characters          |
| Rent Amount      | Number | -          | 0 to 999,999.99         |
| Payment Date     | Date   | -          | Valid date              |
| Payment Method   | Select | -          | Must select option      |
| Landlord Name    | Text   | 100        | Any characters          |

### Optional Fields

| Field            | Type     | Max Length | Validation     |
| ---------------- | -------- | ---------- | -------------- |
| Unit Number      | Text     | 20         | Any characters |
| Additional Notes | Textarea | 500        | Any characters |

## 🔧 Technical Details

### HTML5 Features Used

- Semantic elements (`<main>`, `<section>`, `<aside>`, `<form>`)
- Form validation attributes (`required`, `pattern`, `maxlength`, `min`, `max`)
- Input types (`text`, `number`, `date`, `select`, `textarea`)
- ARIA attributes for accessibility (`aria-live="polite"`)

### CSS3 Features Used

- CSS Grid for main layout
- Flexbox for form and receipt rows
- CSS Variables (Custom Properties)
- Keyframe animations (`@keyframes`)
- Transitions on hover/focus states
- Media queries for responsive design
- Print-specific styles (`@media print`)

### JavaScript Features (for future labs)

- DOM manipulation
- Event listeners (DOMContentLoaded, click, input events)
- Form validation (checkValidity, reportValidity)
- Date formatting
- Currency formatting
- Random number generation (receipt number)
- Print functionality

## 🖨️ Print Features (for future labs)

When printing (or print preview):

- Only the receipt is displayed
- Form panel is hidden
- Receipt is centered on the page
- Box shadows are removed for clean printing
- Border maintained for professional appearance

## ♿ Accessibility

- All form inputs have associated labels
- Material Icons provide visual cues
- Keyboard navigation supported
- Focus indicators visible
- ARIA live region for receipt updates
- Form validation messages clear and helpful

### Requirements

- Internet connection (for Google Fonts and Material Icons)
- JavaScript enabled
- Modern browser with HTML5/CSS3 support

## 📝 JavaScript Functionality

### Button Alerts (Lab Requirement)

```javascript
// Generate Receipt Button
generateBtn.addEventListener("click", function () {
  alert("Generate Receipt"); // Required alert
  // ... validation and receipt generation
});

// Print Button
printBtn.addEventListener("click", function () {
  alert("Print"); // Required alert
  // ... print functionality
});
```

### Receipt Generation (for future labs)

1. Validates all form fields
2. Formats date to long format (e.g., "October 17, 2025")
3. Formats amount as currency ($1,234.56)
4. Generates random 6-digit receipt number
5. Populates all receipt fields
6. Shows/hides notes section based on content
7. Displays receipt with smooth animation

## 📚 Documentation Files

1. **FORM_DOCUMENTATION.md** - Complete detailed documentation including:

   - All form field specifications
   - Data types and validation rules
   - Default values and constraints
   - Button functionality
   - Animation details
   - Accessibility features
   - Testing checklist

2. **FORM_CONTROLS_REFERENCE.txt** - Quick reference table format with:
   - Field specifications table
   - Payment method options
   - Button controls summary
   - Field ID reference
   - HTML attributes
   - Data format examples
   - CSS classes used
   - Icons reference

## 🎓 Learning Outcomes

This lab demonstrates:

1. Semantic HTML5 structure for forms
2. Modern CSS3 layout techniques (Grid, Flexbox)
3. CSS animations and transitions
4. Form validation best practices
5. JavaScript DOM manipulation (planned for future labs)
6. Event handling with JavaScript
7. Responsive web design
8. Print-friendly web pages
9. Accessibility considerations
10. Code organization and documentation

## 🔍 Code Quality

- **Semantic HTML**: Proper use of HTML5 semantic elements
- **Clean CSS**: Organized with comments, consistent naming
- **Readable JavaScript**: Clear variable names, commented code
- **No External Libraries**: Pure HTML, CSS, and JavaScript
- **Well Documented**: Inline comments and separate documentation

## 🎯 Testing Checklist

- [x] All required fields validated
- [x] Optional fields work correctly
- [x] Generate button shows alert
- [x] Print button shows alert
- [x] Save button shows alert
- [x] Date formats properly
- [x] Currency formats with $ and commas
- [x] Responsive on mobile devices
- [x] Animations work smoothly
- [x] Icons display correctly
- [x] Fonts load from Google

## 🚧 Known Limitations (By Design)

- Receipt number is random and not stored (regenerates each time)
- No backend/database integration
- No receipt history
- No PDF download (browser print to PDF can be used)
- Requires internet for Google Fonts and Material Icons

## 📞 Support

For questions about this lab project:

- Review the documentation files
- Check the code comments in HTML, CSS, and JavaScript files
- Refer to the lab rubric for grading criteria

## 📄 License

This is a student lab project for educational purposes.

---

**Course**: Web Programming  
**Lab**: Graded Lab 02  
**Date**: October 17, 2025  
**Focus**: HTML5 & CSS3 UI Development
