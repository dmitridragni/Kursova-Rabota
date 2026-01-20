README - SportNews Project Documentation
========================================

Overview
--------
The SportNews project consists of two main pages: **Home page** and **Scores page**. The project provides users with news and updates about multiple sports including Football, Basketball, Tennis, and Armwrestling. Users can view news cards, match scores, filter content, and switch between light and dark themes.


1. Home Page (index.html)
------------------------
### Overview
The Home page provides sports news highlights with visual cards, modals for full news details, and a smooth scroll navigation system.

### HTML Structure
- **Header**: Fixed, includes logo, navigation menu with submenus for sports, and a theme toggle button.
- **Main Content**: 
  - `.content-block` sections for each sport with main news and smaller photo cards.
  - Modals (`#newsModal`) show full news text when clicking a news card.
- **Footer**: Navigation links and copyright.
- **Scroll-to-top button**: Appears when scrolling past certain content.

### CSS Styling
- Responsive layout for various screen sizes.
- Hover animations on news cards and overlay effects.
- Dark theme support via `body.dark`.
- Header and footer have gradient backgrounds.
- Small photo cards flexibly wrap depending on screen width.

### JavaScript Functionality
- **Smooth Scroll**: Navigation links scroll smoothly to sections.
- **Theme Switcher**: Toggles dark/light theme and saves preference in `localStorage`.
- **Scroll-to-top Button**: Appears when reaching Tennis or Armwrestling blocks; avoids overlapping the footer.
- **Modal News Display**: Clicking on a news card opens a modal with full text and image.

### User Interaction
- Clicking on navigation links scrolls to the relevant section.
- Hovering over submenu highlights the items.
- Clicking a news card opens a modal with full details.
- Theme toggle changes the page appearance and persists choice.
- Scroll-to-top button allows quick return to top.


2. Scores Page (scores.html)
---------------------------
### Overview
The Scores page provides a table of recent matches for multiple sports. Users can filter matches by sport and sort table columns.

### HTML Structure
- **Header**: Logo, dropdown menu for sport filter, and theme toggle button.
- **Main Content**:
  - `.table-wrapper` with a scrollable `<table>` containing: Sport, Match, Score, Status, Date.
  - Rows have tags colored according to sport.
  - Back button to return to the home page.
- **Footer**: Navigation and copyright.

### CSS Styling
- Sticky table headers for easy scrolling.
- Colored tags for sports and special styling for live matches.
- Dark theme support with adjustments for table and main content background.
- Responsive design reduces table height and adapts header layout.

### JavaScript Functionality
- **Table Sorting**: Click headers to sort by column; dates sorted chronologically.
- **Filter by Sport**: Dropdown items filter table rows.
- **Theme Toggle**: Switch between dark and light modes with `localStorage` persistence.

### User Interaction
- Hovering over dropdown items highlights selection.
- Clicking table headers sorts data.
- Selecting a sport filters visible matches.
- Theme toggle switches the page appearance.
- Back button navigates to the Home page.


Project Notes
-------------
- Both pages share a common theme toggle functionality.
- CSS and JS files are modular but coordinated for consistent behavior.
- Fully responsive layouts with attention to accessibility and readability.
- Project is built using HTML, CSS, and vanilla JavaScript.

End of Documentation.