
/* =========================================
   GLASSORA — ADMIN DASHBOARD
========================================= */

(() => {
    "use strict";

    // ---------- CONFIGURATION ----------

    const API_BASE_URL = "https://glassora-backend.onrender.com";

    let adminToken = null;


    // ---------- ELEMENT REFERENCES ----------

    const loginSection = document.getElementById(
        "adminLoginSection"
    );

    const dashboardSection = document.getElementById(
        "adminDashboardSection"
    );

    const loginForm = document.getElementById(
        "adminLoginForm"
    );

    const loginStatus = document.getElementById(
        "adminLoginStatus"
    );

    const loginButton = document.getElementById(
        "adminLoginButton"
    );

    const logoutButton = document.getElementById(
        "adminLogoutButton"
    );

    const dashboardTabs = document.querySelectorAll(
        ".dashboard-tab"
    );

    const enquiriesSection = document.getElementById(
        "enquiriesSection"
    );

    const reviewsSection = document.getElementById(
        "reviewsSection"
    );

    const enquiriesList = document.getElementById(
        "enquiriesList"
    );

    const enquiriesStatus = document.getElementById(
        "enquiriesStatus"
    );

    const refreshEnquiriesButton = document.getElementById(
        "refreshEnquiriesButton"
    );

    const reviewsList = document.getElementById(
        "reviewsList"
    );

    const reviewsStatus = document.getElementById(
        "reviewsStatus"
    );

    const refreshReviewsButton = document.getElementById(
        "refreshReviewsButton"
    );


    // ---------- DASHBOARD NAVIGATION ----------

    function showDashboardSection(sectionName) {

        const showEnquiries = sectionName === "enquiries";

        enquiriesSection.hidden = !showEnquiries;
        reviewsSection.hidden = showEnquiries;

        dashboardTabs.forEach((tab) => {

            const isActive =
                tab.dataset.section === sectionName;

            tab.classList.toggle("active", isActive);

        });

    }


    dashboardTabs.forEach((tab) => {

        tab.addEventListener("click", () => {

            const sectionName = tab.dataset.section;

            showDashboardSection(sectionName);

            if (sectionName === "enquiries") {
                loadEnquiries();
            }

            if (sectionName === "reviews") {
                loadReviews();
            }

        });

    });


    // ---------- HANDLE EXPIRED LOGIN ----------

    function handleUnauthorized() {

        adminToken = null;

        dashboardSection.hidden = true;
        loginSection.hidden = false;

        loginStatus.textContent =
            "Your session has expired. Please sign in again.";

    }


    // ---------- ENQUIRY CARD ----------


function createEnquiryCard(enquiry) {

    const card = document.createElement("article");

    card.className = "enquiry-card";

    const heading = document.createElement("div");

    heading.className = "enquiry-card-heading";

    const customerName = document.createElement("h3");

    customerName.textContent = enquiry.customer_name;

    const enquiryId = document.createElement("span");

    enquiryId.className = "enquiry-id";

    enquiryId.textContent = enquiry.enquiry_id;

    heading.append(customerName, enquiryId);

    const details = document.createElement("div");

    details.className = "enquiry-details";

    function addDetail(label, value) {

        const wrapper = document.createElement("div");

        wrapper.className = "enquiry-detail";

        const detailLabel = document.createElement("span");

        detailLabel.className = "detail-label";

        detailLabel.textContent = label;

        const detailValue = document.createElement("p");

        detailValue.textContent = value;

        wrapper.append(detailLabel, detailValue);

        details.appendChild(wrapper);

    }

    addDetail("Phone", enquiry.customer_phone);

    addDetail("Project Location", enquiry.project_location);

    addDetail(
        "Services",
        Array.isArray(enquiry.services)
            ? enquiry.services.join(", ")
            : "Not specified"
    );

    addDetail("Description", enquiry.description);

    addDetail(
        "Reference Images",
        `${Array.isArray(enquiry.image_paths)
            ? enquiry.image_paths.length
            : 0} image(s)`
    );

    // REFERENCE IMAGE GALLERY

    const imageGallery = document.createElement("div");

    imageGallery.className = "enquiry-image-gallery";

    const imageHeading = document.createElement("h4");

    imageHeading.textContent = "Uploaded Reference Images";

    const imageContainer = document.createElement("div");

    imageContainer.className = "enquiry-images";

    const imageStatus = document.createElement("p");

    imageStatus.className = "enquiry-image-status";

    imageStatus.textContent = "Images will load shortly...";

    imageGallery.append(
        imageHeading,
        imageStatus,
        imageContainer
    );

    const footer = document.createElement("div");

    footer.className = "enquiry-card-footer";

    const status = document.createElement("span");

    status.className = "enquiry-status";

    status.textContent = `Status: ${enquiry.status}`;

    const date = document.createElement("span");

    date.className = "enquiry-date";

    const createdDate = new Date(enquiry.created_at);

    date.textContent = Number.isNaN(createdDate.getTime())
        ? "Date unavailable"
        : createdDate.toLocaleString();

    footer.append(status, date);

    card.append(heading, details, imageGallery, footer);

    return card;

}


// ---------- LOAD ENQUIRY REFERENCE IMAGES ----------

async function loadEnquiryImages(enquiry, imageGallery) {

    const imageStatus = imageGallery.querySelector(
        ".enquiry-image-status"
    );

    const imageContainer = imageGallery.querySelector(
        ".enquiry-images"
    );

    if (
        !Array.isArray(enquiry.image_paths) ||
        enquiry.image_paths.length === 0
    ) {

        imageStatus.textContent = "No reference images attached.";

        return;

    }

    imageStatus.textContent = "Loading reference images...";

    try {

        const response = await fetch(
            `${API_BASE_URL}/api/admin/enquiries/${encodeURIComponent(enquiry.enquiry_id)}/images`,
            {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${adminToken}`
                }
            }
        );

        if (response.status === 401) {
            handleUnauthorized();
            return;
        }

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.detail || "Could not load reference images."
            );
        }

        if (!Array.isArray(data.images) || data.images.length === 0) {

            imageStatus.textContent = "No images available.";

            return;

        }

        data.images.forEach((imageUrl, index) => {

            const image = document.createElement("img");

            image.className = "enquiry-reference-image";

            image.src = imageUrl;

            image.alt = `Reference image ${index + 1}`;

            image.loading = "lazy";

            imageContainer.appendChild(image);

        });

        imageStatus.textContent =
            `${data.images.length} image(s) loaded successfully.`;

    } catch (error) {

        imageStatus.textContent =
            error.message === "Failed to fetch"
                ? "Unable to load reference images."
                : error.message;

    }

}



    // ---------- LOAD ENQUIRIES ----------

    async function loadEnquiries() {

        if (!adminToken) {
            return;
        }

        enquiriesStatus.textContent =
            "Loading customer enquiries...";

        enquiriesList.replaceChildren();

        refreshEnquiriesButton.disabled = true;

        try {

            const response = await fetch(
                `${API_BASE_URL}/api/admin/enquiries`,
                {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${adminToken}`
                    }
                }
            );

            if (response.status === 401) {
                handleUnauthorized();
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.detail || "Could not load enquiries."
                );
            }

            if (!Array.isArray(data) || data.length === 0) {

                enquiriesStatus.textContent =
                    "No customer enquiries have been received yet.";

                return;

            }

            enquiriesStatus.textContent =
                `${data.length} customer enquiry(ies) found.`;

            data.forEach((enquiry) => {

    const card = createEnquiryCard(enquiry);

    enquiriesList.appendChild(card);

    const imageGallery = card.querySelector(
        ".enquiry-image-gallery"
    );

    loadEnquiryImages(enquiry, imageGallery);

});

        } catch (error) {

            enquiriesStatus.textContent =
                error.message === "Failed to fetch"
                    ? "Unable to connect to the backend."
                    : error.message;

        } finally {

            refreshEnquiriesButton.disabled = false;

        }

    }


    // ---------- REVIEW CARD ----------

    function createReviewCard(review) {

        const card = document.createElement("article");

        card.className = "review-card";

        // Review heading

        const heading = document.createElement("div");

        heading.className = "review-card-heading";

        const customerName = document.createElement("h3");

        customerName.textContent = review.customer_name;

        const reviewId = document.createElement("span");

        reviewId.className = "review-id";

        reviewId.textContent = review.review_id;

        heading.append(customerName, reviewId);


        // Rating

        const rating = document.createElement("p");

        rating.className = "review-rating";

        rating.textContent =
            "★".repeat(review.rating) +
            "☆".repeat(5 - review.rating);


        // Review message

        const message = document.createElement("p");

        message.className = "review-message";

        message.textContent = review.message;


        // Status

        const status = document.createElement("span");

        status.className = `review-status ${review.status}`;

        status.textContent = `Status: ${review.status}`;


        // Date

        const date = document.createElement("span");

        date.className = "review-date";

        const createdDate = new Date(review.created_at);

        date.textContent = Number.isNaN(createdDate.getTime())
            ? "Date unavailable"
            : createdDate.toLocaleString();


        // Footer

        const footer = document.createElement("div");

        footer.className = "review-card-footer";

        footer.append(status, date);


        // Moderation buttons

        const actions = document.createElement("div");

        actions.className = "review-actions";

        if (review.status === "pending") {

            const approveButton = document.createElement("button");

            approveButton.type = "button";

            approveButton.className = "approve-review-button";

            approveButton.textContent = "Approve";

            approveButton.addEventListener("click", () => {

                updateReviewStatus(
                    review.review_id,
                    "approved"
                );

            });


            const rejectButton = document.createElement("button");

            rejectButton.type = "button";

            rejectButton.className = "reject-review-button";

            rejectButton.textContent = "Reject";

            rejectButton.addEventListener("click", () => {

                updateReviewStatus(
                    review.review_id,
                    "rejected"
                );

            });

            actions.append(approveButton, rejectButton);

        }


        card.append(
            heading,
            rating,
            message,
            footer,
            actions
        );

        return card;

    }


    // ---------- LOAD REVIEWS ----------

    async function loadReviews() {

        if (!adminToken) {
            return;
        }

        reviewsStatus.textContent =
            "Loading customer reviews...";

        reviewsList.replaceChildren();

        refreshReviewsButton.disabled = true;

        try {

            const response = await fetch(
                `${API_BASE_URL}/api/admin/reviews`,
                {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${adminToken}`
                    }
                }
            );

            if (response.status === 401) {
                handleUnauthorized();
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.detail || "Could not load reviews."
                );
            }

            if (!Array.isArray(data) || data.length === 0) {

                reviewsStatus.textContent =
                    "No customer reviews have been submitted yet.";

                return;

            }

            reviewsStatus.textContent =
                `${data.length} customer review(s) found.`;

            data.forEach((review) => {

                reviewsList.appendChild(
                    createReviewCard(review)
                );

            });

        } catch (error) {

            reviewsStatus.textContent =
                error.message === "Failed to fetch"
                    ? "Unable to connect to the backend."
                    : error.message;

        } finally {

            refreshReviewsButton.disabled = false;

        }

    }


    // ---------- APPROVE OR REJECT REVIEW ----------

    async function updateReviewStatus(reviewId, newStatus) {

        if (!adminToken) {
            return;
        }

        reviewsStatus.textContent =
            `Updating review to ${newStatus}...`;

        try {

            const response = await fetch(
                `${API_BASE_URL}/api/admin/reviews/${encodeURIComponent(reviewId)}/status`,
                {
                    method: "PATCH",
                    headers: {
                        "Authorization": `Bearer ${adminToken}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        status: newStatus
                    })
                }
            );

            if (response.status === 401) {
                handleUnauthorized();
                return;
            }

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.detail || "Could not update review status."
                );
            }

            reviewsStatus.textContent =
                `Review ${newStatus} successfully.`;

            await loadReviews();

        } catch (error) {

            reviewsStatus.textContent =
                error.message === "Failed to fetch"
                    ? "Unable to connect to the backend."
                    : error.message;

        }

    }


    // ---------- REFRESH BUTTONS ----------

    refreshEnquiriesButton.addEventListener(
        "click",
        loadEnquiries
    );

    refreshReviewsButton.addEventListener(
        "click",
        loadReviews
    );


    // ---------- ADMIN LOGIN ----------

    loginForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const username = document.getElementById(
            "adminUsername"
        ).value.trim();

        const password = document.getElementById(
            "adminPassword"
        ).value;

        loginStatus.textContent = "Signing in...";

        loginButton.disabled = true;

        loginButton.textContent = "Please wait...";

        try {

            const formData = new URLSearchParams();

            formData.append("username", username);

            formData.append("password", password);

            const response = await fetch(
                `${API_BASE_URL}/api/admin/login`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/x-www-form-urlencoded"
                    },
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {

                throw new Error(
                    data.detail || "Invalid username or password."
                );

            }

            adminToken = data.access_token;

            loginStatus.textContent = "";

            loginSection.hidden = true;

            dashboardSection.hidden = false;

            loginForm.reset();

            showDashboardSection("enquiries");

            await loadEnquiries();

        } catch (error) {

            loginStatus.textContent =
                error.message === "Failed to fetch"
                    ? "Cannot connect to the server. Please try again."
                    : error.message;

        } finally {

            loginButton.disabled = false;

            loginButton.textContent = "Sign In";

        }

    });


    // ---------- LOGOUT ----------

    logoutButton.addEventListener("click", () => {

        adminToken = null;

        dashboardSection.hidden = true;

        loginSection.hidden = false;

        loginForm.reset();

        loginStatus.textContent = "";

        enquiriesList.replaceChildren();

        reviewsList.replaceChildren();

        enquiriesStatus.textContent =
            "Sign in to view enquiries.";

        reviewsStatus.textContent =
            "Sign in to view reviews.";

        showDashboardSection("enquiries");

    });


    // ---------- INITIAL STATE ----------

    loginSection.hidden = false;

    dashboardSection.hidden = true;

    showDashboardSection("enquiries");

})();
