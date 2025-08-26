// JavaScript Principal - Corre por México
// Version: 1.0.0

document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '60px';
            navMenu.style.left = '0';
            navMenu.style.right = '0';
            navMenu.style.background = 'white';
            navMenu.style.flexDirection = 'column';
            navMenu.style.padding = '1rem';
            navMenu.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
        });
    }
    
    // Quick Filters
    const filterChips = document.querySelectorAll('.filter-chip');
    filterChips.forEach(chip => {
        chip.addEventListener('click', function() {
            this.classList.toggle('active');
            filterRaces();
        });
    });
    
    // Search Functionality
    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            performSearch();
        });
    }
    
    // Newsletter Form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            // Aquí enviarías el email a tu servidor
            console.log('Newsletter subscription:', email);
            
            // Mostrar mensaje de éxito
            alert('¡Gracias por suscribirte! Te enviaremos las mejores carreras cada semana.');
            this.reset();
        });
    }
    
    // Calendar Navigation
    const monthBtns = document.querySelectorAll('.month-btn');
    const currentMonth = document.querySelector('.current-month');
    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    let currentMonthIndex = 7; // Agosto
    
    monthBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.textContent === '←') {
                currentMonthIndex = Math.max(0, currentMonthIndex - 1);
            } else {
                currentMonthIndex = Math.min(11, currentMonthIndex + 1);
            }
            currentMonth.textContent = months[currentMonthIndex] + ' 2025';
            updateCalendar(currentMonthIndex);
        });
    });
    
    // Calendar Events Click
    const calendarEvents = document.querySelectorAll('.calendar-event');
    calendarEvents.forEach(event => {
        event.addEventListener('click', function() {
            showRaceInfo(this.textContent);
        });
    });
    
    // Functions
    function performSearch() {
        const searchInput = document.querySelector('input[type="text"]');
        const distanceSelect = document.querySelector('select[id*="distance"]');
        const monthSelect = document.querySelector('select[id*="month"]');
        
        const searchData = {
            query: searchInput?.value || '',
            distance: distanceSelect?.value || '',
            month: monthSelect?.value || ''
        };
        
        console.log('Performing search:', searchData);
        
        // Aquí implementarías la búsqueda real
        // Por ahora, solo mostramos los datos
        alert('Buscando carreras...\n' + 
              'Ciudad/Evento: ' + searchData.query + '\n' +
              'Distancia: ' + (searchData.distance || 'Todas') + '\n' +
              'Mes: ' + (searchData.month || 'Todos'));
    }
    
    function filterRaces() {
        const activeFilters = document.querySelectorAll('.filter-chip.active');
        const filters = Array.from(activeFilters).map(f => f.textContent);
        
        console.log('Active filters:', filters);
        
        // Aquí implementarías el filtrado real
        // Por ahora, solo mostramos los filtros activos
        if (filters.length > 0) {
            console.log('Filtrando por:', filters.join(', '));
        }
    }
    
    function updateCalendar(monthIndex) {
        console.log('Updating calendar for month:', monthIndex);
        // Aquí actualizarías el calendario con los eventos del mes
    }
    
    function showRaceInfo(raceName) {
        alert('Información de la carrera: ' + raceName + '\n\n' +
              'Aquí se mostraría la información completa de la carrera.');
    }
    
    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Lazy Loading for Images (if you add images later)
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img.lazy').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    console.log('Corre por México - Scripts loaded successfully');
});