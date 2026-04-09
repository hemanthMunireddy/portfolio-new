# Hemanth Munireddy - Portfolio Website

A modern, responsive portfolio website for Hemanth Munireddy, a Controls & Automation Engineer.

## 🌟 Features

- **Modern Design**: Clean, professional UI with smooth animations
- **Fully Responsive**: Optimized for all devices (desktop, tablet, mobile)
- **Interactive Elements**: Hover effects, scroll animations, and smooth navigation
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Fast Performance**: Minimal dependencies, optimized CSS and JS
- **Netlify Ready**: Easy deployment configuration

## 📁 Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles and responsive design
├── js/
│   └── script.js       # Interactive features and animations
├── README.md           # This file
└── netlify.toml        # Netlify deployment configuration
```

## 🚀 Getting Started

### Local Development

1. Clone or download this repository
2. Open `index.html` in your browser
3. No build process required - it's pure HTML, CSS, and JavaScript!

### Using a Local Server (Recommended)

For the best development experience, use a local server:

```bash
# Using Python
python -m http.server 8000

# Using Node.js (npx serve)
npx serve

# Using VS Code Live Server extension
# Right-click index.html and select "Open with Live Server"
```

Then open `http://localhost:8000` in your browser.

## 🛠️ Customization

### Adding a Profile Photo

1. Add your photo to the `assets/images/` directory
2. Update the `.image-placeholder` in `index.html`:

```html
<div class="hero-image fade-up">
    <img src="assets/images/profile.jpg" alt="Hemanth Munireddy" class="profile-image">
</div>
```

3. Add corresponding CSS in `style.css`:

```css
.profile-image {
    width: 350px;
    height: 350px;
    border-radius: 50%;
    object-fit: cover;
    box-shadow: var(--shadow-xl);
}
```

### Adding a Resume PDF

1. Add your resume PDF to the project (e.g., `assets/resume.pdf`)
2. Update the resume button in `index.html`:

```html
<a href="assets/resume.pdf" class="btn btn-secondary" download>
    <i class="fas fa-download"></i> Download Resume
</a>
```

### Updating Content

- **Personal Info**: Update name, title, and description in the hero section
- **Skills**: Modify the skills grid in the Skills section
- **Experience**: Update the timeline items in the Experience section
- **Projects**: Add, remove, or modify project cards in the Projects section
- **Contact**: Update contact links and information

### Changing Colors

Edit the CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #0a1628;      /* Main dark color */
    --secondary-color: #1e3a5f;    /* Secondary color */
    --accent-color: #3b82f6;       /* Accent/highlight color */
    --accent-hover: #2563eb;       /* Accent hover state */
}
```

## 🌐 Deployment

### Deploy to Netlify

#### Option 1: Drag and Drop

1. Go to [Netlify Drop](https://app.netlify.com/drop)
2. Drag and drop the entire `portfolio` folder
3. Your site will be live instantly!

#### Option 2: Git Integration

1. Push your code to GitHub/GitLab/Bitbucket
2. Connect your repository to Netlify
3. Use these build settings:
   - **Build command**: (leave empty)
   - **Publish directory**: `/` (root)

#### Option 3: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

### Environment Variables

No environment variables are required for this static site.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome for Android)

## 🎨 Design Features

- **Color Scheme**: Professional blue tones with clean whites and grays
- **Typography**: Inter (sans-serif) and Playfair Display (serif)
- **Icons**: Font Awesome 6.4.0
- **Animations**: CSS transitions and Intersection Observer API

## 📄 Sections Included

1. **Navigation**: Fixed header with smooth scroll links
2. **Hero**: Introduction with CTA buttons
3. **About**: Professional summary with stats
4. **Skills**: Categorized technical skills
5. **Experience**: Timeline of work history
6. **Projects**: Portfolio of projects with links
7. **Education**: Academic background
8. **Certifications**: Professional certifications
9. **Publication**: IEEE Xplore publication
10. **Contact**: Contact information and links
11. **Footer**: Copyright and social links

## 🔧 Maintenance

### Performance Tips

- Optimize images before uploading
- Use WebP format for better compression
- Minimize CSS and JS for production (optional)

### SEO Tips

- Update meta description with relevant keywords
- Add Open Graph tags for social sharing
- Submit sitemap to search engines

## 📞 Support

For questions or issues, please contact:
- LinkedIn: [linkedin.com/in/hemanthmuni/](https://www.linkedin.com/in/hemanthmuni/)
- GitHub: [github.com/hemanthmunireddy](https://github.com/hemanthmunireddy)

## 📄 License

This project is open source and available for personal and commercial use.

---

Built with ❤️ for Hemanth Munireddy