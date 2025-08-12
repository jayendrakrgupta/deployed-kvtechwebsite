document.addEventListener('DOMContentLoaded', function () {
    const buttons = document.querySelectorAll('.PositionButton, .PositionSelectedButton');
    let selectedButton = document.querySelector('.PositionSelectedButton');

    buttons.forEach(button => {
        button.addEventListener('click', function () {
            if (selectedButton) {
                selectedButton.classList.remove('PositionSelectedButton');
                selectedButton.classList.add('PositionButton');
            }
            this.classList.remove('PositionButton');
            this.classList.add('PositionSelectedButton');
            selectedButton = this;

            // Render jobs based on the selected filter
            const filter = this.textContent === "View all" ? "" : this.textContent;
            renderJobs(filter);
        });
    });

    // View Open Positions button
    const viewOpenPositionsBtn = document.querySelector('.open_position');
    if (viewOpenPositionsBtn) {
        viewOpenPositionsBtn.addEventListener('click', function (e) {
            e.preventDefault();
            const targetElement = document.querySelector('#applyJobContainer');
            if (targetElement) {
                const yOffset = targetElement.getBoundingClientRect().top + window.pageYOffset;
                window.scrollTo({
                    top: yOffset,
                    behavior: 'smooth'
                });
            }
        });
    }

     // Array of job objects
     const jobs = [
        {
            title: "Motion Graphic Designer",
            description: "We're looking for a mid-level motion graphic designer to join our team.",
            tags: ["Full Time", "1-2 Yrs Experience"],
            category: "Design"
        },
        {
            title: "SEO Intern",
            description: "We're looking for a fresher in SEO to join our team.",
            tags: ["Full Time", "0-1 Yr Experience"],
            category: "Marketing"
        },
        {
            title: "Video Editor",
            description: "We're looking for a mid-level video editor to join our team.",
            tags: ["Full Time", "1-3 Yrs Experience"],
            category: "Design"
        }
    ];

        // Function to render jobs
        function renderJobs(filter = "") {
            const jobContainer = document.querySelector('.JobCardContainerDiv');
            jobContainer.innerHTML = ""; // Clear existing jobs
    
            jobs.forEach(job => {
                if (filter === "" || job.category === filter) {
                    const jobCard = `
                        <div class="JobCardContainer">
                            <div>
                                <h4>${job.title}</h4>
                                <p class="jobDescription">${job.description}</p>
                                <div class="tagContainer">
                                    ${job.tags.map(tag => `<div class="jobTag">${tag}</div>`).join('')}
                                </div>
                            </div>
                            <div class="applyTagContainer">
                                <h3 class="applyText">Apply</h3>
                                <img src="assets/images/top-right.png" alt="apply" class="applyIcon" />
                            </div>
                        </div>
                        <div class="line"></div> <!-- Separator line -->
                    `;
                    jobContainer.insertAdjacentHTML('beforeend', jobCard);
                }
            });
    
            // Reattach event listeners to the newly created apply buttons
            attachApplyButtonHandlers();
        }
    
        // Function to attach event listeners to apply buttons
        function attachApplyButtonHandlers() {
            const applyButtons = document.querySelectorAll('.applyTagContainer');
            applyButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const jobCard = this.closest('.JobCardContainer');
                    const jobTitle = jobCard.querySelector('h4').textContent;
                    openApplicationForm(jobTitle);
                });
            });
        }
    
        // Initial render
        renderJobs();
    
        // Close button handler
        const closeButton = document.querySelector('.closeIcon');
        if (closeButton) {
            closeButton.addEventListener('click', closeApplicationForm);
        }


    // For sliding cards 
    const splideElement = document.querySelector('.splide');
    if (splideElement) {
        try {
            const splide = new Splide('.splide', {
                type: 'loop',
                perPage: 1,
                autoplay: true,
                interval: 3000,
                pauseOnHover: true,
                pagination: true,
                arrows: true,
                cover: false,
                heightRatio: 0,
                autoHeight: true,
                paginationColor: '#000',
                paginationActiveColor: '#000'
            });
            splide.mount();
        } catch (error) {
            console.error('Error initializing Splide:', error);
        }
    }

    // For FAQ 
    const faqQuestions = document.querySelectorAll('.faqQuestionDiv');
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            toggleFaq(this);
        });
    });

    function toggleFaq(element) {
        const faqAnswer = element.nextElementSibling;
        const plusIcon = element.querySelector('.faqPlusIcon');
        const minusIcon = element.querySelector('.faqMinusIcon');
        
        const allFaqs = document.querySelectorAll('.FaqInnerContainer');
        allFaqs.forEach(faq => {
            if (faq !== element.parentElement) {
                const answer = faq.querySelector('.faqAnswer');
                const plus = faq.querySelector('.faqPlusIcon');
                const minus = faq.querySelector('.faqMinusIcon');
                answer.style.maxHeight = null;
                plus.classList.remove('hiddenFaq');
                minus.classList.add('hiddenFaq');
            }
        });

        if (faqAnswer.style.maxHeight) {
            faqAnswer.style.maxHeight = null;
            plusIcon.classList.remove('hiddenFaq');
            minusIcon.classList.add('hiddenFaq');
        } else {
            faqAnswer.style.maxHeight = faqAnswer.scrollHeight + "px";
            plusIcon.classList.add('hiddenFaq');
            minusIcon.classList.remove('hiddenFaq');
        }
    }

    // Application form handlers
    function openApplicationForm(jobTitle) {
        document.getElementById('applicationOverlay').classList.remove('hidden');
        document.getElementById('selectedJobTitle').textContent = jobTitle;
        document.body.style.overflow = 'hidden';
    }

    function closeApplicationForm() {
        document.getElementById('applicationOverlay').classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    // Mobile number input handling
    const mobileInput = document.querySelector('input[name="mobile"]');
    if (mobileInput) {
        mobileInput.style.appearance = 'textfield';
        
        mobileInput.addEventListener('input', function(e) {
            if (this.value.length > 10) {
                this.value = this.value.slice(0, 10);
            }
            if (this.value.startsWith('0')) {
                this.value = this.value.replace(/^0+/, '');
            }
        });

        mobileInput.addEventListener('keydown', function(e) {
            if (['e', 'E', '+', '-', '.'].includes(e.key)) {
                e.preventDefault();
            }
        });
    }

  

});
