const EVENTS_DB = [
    {
        id: 1,
        title: "Qawwali Night at the Fort",
        date: "OCT 12",
        time: "08:00 PM",
        location: "Lahore Fort, Lahore",
        desc: "A mesmerizing evening of Sufi music under the stars at the historic Shahi Qila.",
        image: "assets/img/pk-event-1.jpg",
        tag: "Culture"
    },
    {
        id: 2,
        title: "Truck Art Workshop",
        date: "NOV 04",
        time: "11:00 AM",
        location: "Lok Virsa, Islamabad",
        desc: "Learn the vibrant strokes of Pakistani truck art from master artisans.",
        image: "assets/img/pk-event-2.jpg",
        tag: "Art"
    },
    {
        id: 3,
        title: "Coke Studio Live",
        date: "NOV 09",
        time: "07:30 PM",
        location: "Expo Center, Karachi",
        desc: "Experience the magic of Coke Studio live with your favorite artists.",
        image: "assets/img/pk-event-3.jpg",
        tag: "Music"
    },
    {
        id: 4,
        title: "Sunday Book Bazaar",
        date: "DEC 01",
        time: "09:00 AM",
        location: "Anarkali, Lahore",
        desc: "Hunt for rare literary gems and vintage books in the heart of old Lahore.",
        image: "assets/img/pk-event-4.jpg",
        tag: "Culture"
    },
    {
        id: 5,
        title: "Lahore Eat Festival",
        date: "DEC 12",
        time: "01:00 PM",
        location: "Jillani Park, Lahore",
        desc: "The biggest food festival in Pakistan celebrating traditional and modern cuisine.",
        image: "assets/img/pk-event-5.jpg",
        tag: "Food"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const eventsGrid = document.getElementById('events-grid');
    const searchInput = document.getElementById('search-input');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const noResults = document.getElementById('no-results');

    let currentFilter = 'All';
    let currentSearch = '';

    const menuToggle = document.getElementById('menu-toggle');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            document.body.classList.toggle('menu-open');
        });
    }

    const renderEvents = () => {
        const filtered = EVENTS_DB.filter(ev => {
            const lowerTerm = currentSearch.toLowerCase();
            const matchesSearch = ev.title.toLowerCase().includes(lowerTerm) ||
                ev.location.toLowerCase().includes(lowerTerm) ||
                ev.tag.toLowerCase().includes(lowerTerm);

            if (!matchesSearch) return false;

            if (currentFilter === 'All') return true;
            return ev.tag === currentFilter;
        });

        if (filtered.length === 0) {
            eventsGrid.innerHTML = '';
            noResults.classList.remove('d-none');
        } else {
            noResults.classList.add('d-none');
            eventsGrid.innerHTML = filtered.map((event, index) => `
                <div class="col animate-in" style="animation-delay: ${index * 0.1}s">
                    <div class="card h-100 card-custom">
                        <div class="card-img-wrapper">
                            <span class="position-absolute top-0 start-0 m-3 badge bg-white text-dark shadow-sm text-uppercase fw-bold" style="font-size: 0.7rem; letter-spacing: 1px;">
                                ${event.tag}
                            </span>
                            <img src="${event.image}" class="card-img-top" alt="${event.title}">
                        </div>
                        <div class="card-body p-4 d-flex flex-column">
                            <div class="d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom border-light">
                                <div class="d-flex align-items-center gap-2">
                                    <span class="rounded-circle bg-success" style="width: 6px; height: 6px;"></span>
                                    <small class="text-uppercase fw-bold text-muted" style="font-size: 0.7rem;">${event.date}</small>
                                </div>
                                <small class="text-muted" style="font-size: 0.75rem;">${event.time}</small>
                            </div>

                            <h5 class="card-title font-serif mb-2 text-truncate">${event.title}</h5>
                            <p class="card-text text-muted small mb-4 flex-grow-1" style="display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${event.desc}</p>

                            <div class="mt-auto pt-3 d-flex justify-content-between align-items-center border-top border-light mt-3">
                                <div class="d-flex align-items-center text-muted small">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="me-1 opacity-75"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                    ${event.location}
                                </div>
                                <a href="#" class="btn btn-sm btn-custom-primary px-3 py-1" style="border-radius: 20px; font-size: 0.8rem;">Register</a>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    };

    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        renderEvents();
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            currentFilter = btn.dataset.filter;
            renderEvents();
        });
    });

    renderEvents();
});
