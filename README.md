# Fruit App - E-commerce React Application

This is a front-end e-commerce web application built with React. It provides users with a clean and modern interface to browse, purchase, and manage fruit and vegetable products.

## Features

*   **Product Catalog:** Browse a wide variety of fruits and vegetables.
*   **Product Details:** View detailed information for each product.
*   **Shopping Cart:** Add products to a cart and manage cart items.
*   **Checkout Process:** A seamless checkout experience.
*   **User Authentication:** Login functionality for users.
*   **Responsive Design:** The application is fully responsive and works on all screen sizes.

## Technologies Used

*   **React:** A JavaScript library for building user interfaces.
*   **React Router:** For declarative routing in the application.
*   **Redux Toolkit:** For predictable state management.
*   **Tailwind CSS:** A utility-first CSS framework for styling.
*   **Material-UI:** For some UI components.

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have Node.js and npm installed on your machine.

*   [Node.js](https://nodejs.org/)
*   [npm](https://www.npmjs.com/get-npm)

### Installation

1.  Clone the repository:
    ```sh
    git clone https://github.com/Daksh-Dixit21/Ecommerce_WebSite_React.git
    ```
2.  Navigate to the project directory:
    ```sh
    cd Ecommerce_WebSite_React
    ```
3.  Install the dependencies:
    ```sh
    npm install
    ```

### Running the Application

To run the application in development mode, execute the following command:

```sh
npm start
```

This will open the app in your default browser at [http://localhost:3000](http://localhost:3000).

## Available Scripts

In the project directory, you can run:

*   `npm start`: Runs the app in the development mode.
*   `npm test`: Launches the test runner in the interactive watch mode.
*   `npm run build`: Builds the app for production to the `build` folder.
*   `npm run eject`: Removes the single dependency and copies all the configuration files and transitive dependencies (webpack, Babel, ESLint, etc.) right into your project.

## Project Structure

The project structure is organized as follows:

```
src/
├── components/       # Reusable UI components
│   ├── common/       # Common components like Header and Footer
│   ├── home/         # Components specific to the Home page
│   ├── pages/        # Page components
│   └── ...
├── data/             # Static data for the application
├── redux/            # Redux store, slices, and actions
├── App.js            # Main application component
├── index.js          # Entry point of the application
└── ...
```
