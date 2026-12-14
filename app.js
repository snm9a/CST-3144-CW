let app = new Vue({
    el: "#app",

    data: {
        sitename: "After-School Lessons",
        showLessons: true,
        searchText: "",
        sortBy: "topic",
        sortOrder: "asc",
        cart: [],
        customerName: "",
        customerPhone: "",
        customerEmail: "",
        country: "United Arab Emirates",
        city: "",
        address: "",
        zipCode: "",
        notes: "",
        allCountries: [
            "Afghanistan", "Åland Islands", "Albania", "Algeria", "American Samoa", "Andorra", "Angola",
            "Anguilla", "Antigua & Barbuda", "Argentina", "Armenia", "Aruba", "Australia", "Austria",
            "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize",
            "Benin", "Bermuda", "Bhutan", "Bolivia", "Bosnia & Herzegovina", "Botswana", "Brazil",
            "British Indian Ocean Territory", "British Virgin Islands", "Brunei", "Bulgaria", "Burkina Faso",
            "Burundi", "Cambodia", "Cameroon", "Canada", "Cape Verde", "Caribbean Netherlands",
            "Cayman Islands", "Central African Republic", "Chad", "Chile", "China", "Christmas Island",
            "Cocos (Keeling) Islands", "Colombia", "Comoros", "Congo - Brazzaville", "Congo - Kinshasa",
            "Cook Islands", "Costa Rica", "Côte d’Ivoire", "Croatia", "Cuba", "Curaçao", "Cyprus", "Czechia",
            "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador", "Egypt", "El Salvador",
            "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Falkland Islands",
            "Faroe Islands", "Fiji", "Finland", "France", "French Guiana", "French Polynesia",
            "French Southern Territories", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Gibraltar",
            "Greece", "Greenland", "Grenada", "Guadeloupe", "Guam", "Guatemala", "Guernsey", "Guinea",
            "Guinea-Bissau", "Guyana", "Haiti", "Honduras", "Hong Kong SAR China", "Hungary", "Iceland",
            "India", "Indonesia", "Iran", "Iraq", "Ireland", "Isle of Man", "Israel", "Italy", "Jamaica",
            "Japan", "Jersey", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kuwait", "Kyrgyzstan", "Laos",
            "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania", "Luxembourg",
            "Macao SAR China", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta",
            "Marshall Islands", "Martinique", "Mauritania", "Mauritius", "Mayotte", "Mexico", "Micronesia",
            "Moldova", "Monaco", "Mongolia", "Montenegro", "Montserrat", "Morocco", "Mozambique",
            "Myanmar (Burma)", "Namibia", "Nauru", "Nepal", "Netherlands", "New Caledonia", "New Zealand",
            "Nicaragua", "Niger", "Nigeria", "Niue", "Norfolk Island", "North Korea", "North Macedonia",
            "Northern Mariana Islands", "Norway", "Oman", "Pakistan", "Palau", "Palestinian Territories",
            "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Pitcairn Islands", "Poland",
            "Portugal", "Puerto Rico", "Qatar", "Réunion", "Romania", "Russia", "Rwanda", "Samoa",
            "San Marino", "São Tomé & Príncipe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles",
            "Sierra Leone", "Singapore", "Sint Maarten", "Slovakia", "Slovenia", "Solomon Islands", "Somalia",
            "South Africa", "South Georgia & South Sandwich Islands", "South Korea", "South Sudan", "Spain",
            "Sri Lanka", "St. Barthélemy", "St. Helena", "St. Kitts & Nevis", "St. Lucia", "St. Martin",
            "St. Pierre & Miquelon", "St. Vincent & Grenadines", "Sudan", "Suriname", "Svalbard & Jan Mayen",
            "Sweden", "Switzerland", "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste",
            "Togo", "Tokelau", "Tonga", "Trinidad & Tobago", "Tunisia", "Türkiye", "Turkmenistan",
            "Turks & Caicos Islands", "Tuvalu", "U.S. Virgin Islands", "Uganda", "Ukraine",
            "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan", "Vanuatu",
            "Vatican City", "Venezuela", "Vietnam", "Wallis & Futuna", "Western Sahara", "Yemen", "Zambia",
            "Zimbabwe"
        ],
        citiesByCountry: {
            "United Arab Emirates": ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain", "Al Ain"],
            "Saudi Arabia": ["Riyadh", "Jeddah", "Dammam", "Mecca", "Medina", "Khobar"],
            "Qatar": ["Doha", "Al Wakrah", "Al Khor", "Lusail"],
            "Oman": ["Muscat", "Salalah", "Sohar", "Nizwa"],
            "Kuwait": ["Kuwait City", "Hawalli", "Salmiya", "Jahra"],
            "Bahrain": ["Manama", "Muharraq", "Riffa", "Isa Town"],
            "United Kingdom": ["London", "Manchester", "Birmingham", "Edinburgh", "Liverpool"],
            "Iran": ["Tehran", "Mashhad", "Isfahan", "Shiraz", "Tabriz"],
            "India": ["Mumbai", "Delhi", "Bengaluru", "Chennai", "Hyderabad"],
            "Pakistan": ["Karachi", "Lahore", "Islamabad", "Rawalpindi"],
            "Egypt": ["Cairo", "Alexandria", "Giza", "Sharm El Sheikh"],
            "Jordan": ["Amman", "Irbid", "Zarqa", "Aqaba"],
            "Lebanon": ["Beirut", "Tripoli", "Sidon", "Byblos"],
            "Türkiye": ["Istanbul", "Ankara", "Izmir", "Antalya"],
            "United States": ["New York", "Los Angeles", "Chicago", "Houston", "Miami"],
            "Canada": ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa"],
            "Germany": ["Berlin", "Munich", "Hamburg", "Frankfurt"],
            "France": ["Paris", "Lyon", "Marseille", "Nice"],
            "Philippines": ["Manila", "Cebu", "Davao", "Quezon City"]
        },
        checkoutMessage: "",
        checkoutError: "",
        placingOrder: false,
        lastOrder: null,
        apiUrl: (location.protocol === "file:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")
            ? "http://localhost:3000"
            : "https://m00987025-after-school.onrender.com",
        lessons: [],
        loadingMessage: "Loading lessons...",
        searchIds: null,
        teachers: [],
        selectedTeacher: "",
        teacherIds: null,
        searchTimer: null
    },

    watch: {
        country: function () {
            this.city = "";
        },

        searchText: function () {
            const app = this;
            clearTimeout(this.searchTimer);

            this.searchTimer = setTimeout(function () {
                const query = app.searchText.trim();

                if (query === "") {
                    app.searchIds = null;
                    return;
                }

                fetch(app.apiUrl + "/search?q=" + encodeURIComponent(query))
                    .then(function (response) {
                        return response.json();
                    })
                    .then(function (results) {
                        app.searchIds = results.map(function (lesson) {
                            return lesson._id;
                        });
                    })
                    .catch(function (error) {
                        console.error("Search failed:", error);
                    });
            }, 300);
        },

        selectedTeacher: function (teacherId) {
            const app = this;

            if (teacherId === "") {
                this.teacherIds = null;
                return;
            }

            fetch(this.apiUrl + "/teachers/" + teacherId + "/lessons")
                .then(function (response) {
                    return response.json();
                })
                .then(function (results) {
                    app.teacherIds = results.map(function (lesson) {
                        return lesson._id;
                    });
                })
                .catch(function (error) {
                    console.error("Could not load teacher lessons:", error);
                });
        }
    },

    created: function () {
        const app = this;

        fetch(this.apiUrl + "/lessons")
            .then(function (response) {
                return response.json();
            })
            .then(function (data) {
                app.lessons = data;
                app.loadingMessage = "";
            })
            .catch(function (error) {
                console.error("Could not load lessons:", error);
                app.loadingMessage = "Could not load lessons. Please try again later.";
            });

        fetch(this.apiUrl + "/teachers")
            .then(function (response) {
                return response.json();
            })
            .then(function (data) {
                app.teachers = data;
            })
            .catch(function (error) {
                console.error("Could not load teachers:", error);
            });
    },

    computed: {
        sortedLessons: function () {
            const field = this.sortBy;
            const order = this.sortOrder;
            const searchIds = this.searchIds;
            const teacherIds = this.teacherIds;

            const result = this.lessons.filter(function (lesson) {
                const matchesSearch = searchIds === null || searchIds.includes(lesson._id);
                const matchesTeacher = teacherIds === null || teacherIds.includes(lesson._id);
                return matchesSearch && matchesTeacher;
            });

            result.sort(function (a, b) {
                let comparison;

                if (field === "price" || field === "space") {
                    comparison = a[field] - b[field];
                } else {
                    comparison = a[field].localeCompare(b[field]);
                }

                if (order === "desc") {
                    comparison = -comparison;
                }

                return comparison;
            });

            return result;
        },

        groupedCart: function () {
            const grouped = [];

            for (let i = 0; i < this.cart.length; i++) {
                const lessonId = this.cart[i];
                const lesson = this.findLesson(lessonId);

                const existingItem = grouped.find(function (item) {
                    return item.lesson._id === lessonId;
                });

                if (existingItem) {
                    existingItem.quantity++;
                } else {
                    grouped.push({ lesson: lesson, quantity: 1 });
                }
            }

            return grouped;
        },

        cartItemCount: function () {
            return this.cart.length;
        },

        cartTotal: function () {
            let total = 0;

            for (let i = 0; i < this.cart.length; i++) {
                const lesson = this.findLesson(this.cart[i]);
                if (lesson) {
                    total += lesson.price;
                }
            }

            return total;
        },

        validName: function () {
            return this.customerName.trim() !== "" && /^[A-Za-z ]+$/.test(this.customerName);
        },

        validPhone: function () {
            return this.customerPhone !== "" && /^[0-9]+$/.test(this.customerPhone);
        },

        validEmail: function () {
            const email = this.customerEmail.trim();
            return email === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        },

        validZip: function () {
            const zip = this.zipCode.trim();
            return zip === "" || /^[A-Za-z0-9 -]{3,10}$/.test(zip);
        },

        countries: function () {
            return this.allCountries;
        },

        cities: function () {
            return this.citiesByCountry[this.country] || [];
        },

        canCheckout: function () {
            return this.cart.length > 0 && this.validName && this.validPhone && this.validEmail && this.validZip;
        }
    },

    methods: {
        openCart: function () {
            if (this.cart.length > 0) {
                this.showLessons = false;
            }
        },

        closeConfirmation: function () {
            this.checkoutMessage = "";
            this.lastOrder = null;
        },

        findLesson: function (lessonId) {
            return this.lessons.find(function (lesson) {
                return lesson._id === lessonId;
            });
        },

        addToCart: function (lesson) {
            if (lesson.space <= 0) {
                return;
            }

            this.cart.push(lesson._id);
            lesson.space--;

            this.checkoutMessage = "";
        },

        removeOneFromCart: function (lessonId) {
            const index = this.cart.indexOf(lessonId);
            if (index === -1) {
                return;
            }

            const lesson = this.findLesson(lessonId);
            if (!lesson) {
                return;
            }

            lesson.space++;
            this.cart.splice(index, 1);

            this.checkoutMessage = "";

            if (this.cart.length === 0) {
                this.showLessons = true;
            }
        },

        checkout: function () {
            if (!this.canCheckout || this.placingOrder) {
                return;
            }

            const app = this;
            const customer = this.customerName.trim();
            const selectedSpaces = this.cartItemCount;
            const activities = this.groupedCart.length;
            const total = this.cartTotal;
            const lines = this.groupedCart.map(function (item) {
                return {
                    topic: item.lesson.topic,
                    quantity: item.quantity,
                    subtotal: item.lesson.price * item.quantity
                };
            });

            this.checkoutError = "";
            this.placingOrder = true;

            const order = {
                name: customer,
                phone: this.customerPhone,
                lessons: this.groupedCart.map(function (item) {
                    return { lessonId: item.lesson._id, spaces: item.quantity };
                }),
                email: this.customerEmail.trim(),
                address: {
                    street: this.address.trim(),
                    city: this.city,
                    country: this.country,
                    zipCode: this.zipCode.trim()
                },
                notes: this.notes.trim(),
                total: total
            };

            fetch(this.apiUrl + "/orders", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(order)
            })
                .then(function (response) {
                    if (!response.ok) {
                        throw new Error("Order was not saved");
                    }
                    return response.json();
                })
                .then(function (saved) {
                    app.lastOrder = {
                        reference: String(saved.orderId).slice(-8).toUpperCase(),
                        lines: lines
                    };

                    return Promise.all(app.groupedCart.map(function (item) {
                        return fetch(app.apiUrl + "/lessons/" + item.lesson._id, {
                            method: "PUT",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ space: item.lesson.space })
                        });
                    }));
                })
                .then(function () {
                    app.showConfirmation(customer, selectedSpaces, activities, total);
                })
                .catch(function (error) {
                    console.error("Checkout failed:", error);
                    app.lastOrder = null;
                    app.checkoutError = "Sorry, your booking could not be saved. Please try again.";
                })
                .then(function () {
                    app.placingOrder = false;
                });
        },

        showConfirmation: function (customer, selectedSpaces, activities, total) {
            this.checkoutMessage =
                "Thank you, " + customer +
                "! Your booking for " + selectedSpaces +
                (selectedSpaces === 1 ? " space" : " spaces") +
                " across " + activities +
                (activities === 1 ? " activity" : " activities") +
                " has been confirmed. Total: " + total + " AED.";

            this.cart = [];
            this.customerName = "";
            this.customerPhone = "";
            this.customerEmail = "";
            this.address = "";
            this.zipCode = "";
            this.notes = "";
            this.country = "United Arab Emirates";
            this.city = "";
            this.showLessons = true;

            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    }
});
