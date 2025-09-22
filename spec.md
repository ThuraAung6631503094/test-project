# Specification: BookNest - A Book Review Platform

## 1. System Context

**BookNest** is a web platform where users can find books, read reviews from other users, and post their own reviews.

The primary users are:
- **Readers:** General users who want to browse for books and read reviews to decide what to read next.
- **Reviewers:** Logged-in users who can post, edit, and delete their own book reviews.



## 2. Functional Requirements

The system must allow users to perform the following actions:

- **User Authentication (Auth):**
    - Users must be able to register for a new account.
    - Users must be able to log in and log out.
- **Book Management (CRUD):**
    - The system will have a pre-populated list of books. (Simplification for prototype).
    - Users can view a list of all books (`Read`).
    - Users can view the details of a single book (`Read`).
- **Review Management (CRUD):**
    - Logged-in users can add a review to a book (`Create`).
    - Logged-in users can view all reviews for a book (`Read`).
    - Users can edit their own reviews (`Update`).
    - Users can delete their own reviews (`Delete`).
- **Search & Filter:**
    - Users can search for books by title or author.

## 3. Non-functional Requirements

- **Performance:** The main page should load in under 3 seconds. API responses should be faster than 500ms.
- **Usability:** The interface should be clean, intuitive, and easy to navigate for non-technical users.
- **Constraints:** The project must be built using Node.js/Express for the backend and standard HTML/CSS/JavaScript for the frontend. It must run in modern web browsers (Chrome, Firefox).

## 4. User Stories

1.  **As a reader**, I want to search for a book by its title so that I can easily find its review page.
2.  **As a reviewer**, I want to post a star rating and a text review for a book I've read so that I can share my opinion with others.
3.  **As a reviewer**, I want to be able to edit my review in case I change my mind or make a typo.

## 5. Acceptance Criteria

- **Story 1 (Search):**
    - **Given** I am on the homepage, **when** I type "Dune" into the search bar and press Enter, **then** I should be shown a list of results including the book "Dune".
- **Story 2 (Create Review):**
    - **Given** I am a logged-in user on a book's detail page, **when** I submit a review with a 5-star rating and the text "Amazing book!", **then** the API should return a `201 Created` status, and my new review should appear on the page without needing to refresh.
- **Story 3 (Edit Review):**
    - **Given** I am logged in and viewing my own review, **when** I click the "Edit" button and change the text, **then** the review should update on the screen, and the API should return a `200 OK` status.