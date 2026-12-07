# A5 — MarketTimeMachine

## Authors
Names: Hyeonbeen Han

Emails: hyeonbeh@uci.edu

## Project Basics

### 1. What framework(s) did you use?
I used Angular 21 with TypeScript, HTML, and CSS. I used Angular routing, standalone components, template-driven forms, and the browser Fetch API.

### 2. How can we run your app?
From the repository root, run the following commands. Node.js 24 LTS is recommended.

```bash
npm install
npm start
```

Open http://localhost:4200, or the URL printed in the terminal. An internet connection is required for market data. To create a production build, run `npm run build`.

### 3. How long, in hours, did it take you to complete this assignment?
Approximately 20 hours, including development and testing.

### 4. What online resources did you consult when completing this assignment?
I used ChatGPT (https://chatgpt.com/) extensively to plan the application, generate and revise Angular code, simplify the file structure, implement the interface and API integration, troubleshoot failed API requests, and draft documentation.

Example prompts included:
- Create a compact Angular investment simulator and comparison website that satisfies the A5 rubric.
- Simplify the file tree and avoid unnecessary services and models.
- Fix the failed historical cryptocurrency price requests.
- Adjust the supported historical date range and explain how to test responsive design.

The application uses the Coinbase Exchange API (https://api.exchange.coinbase.com/) and a CryptoCompare fallback (https://min-api.cryptocompare.com/).

### 5. What classmates or other individuals did you consult as part of this assignment? What did you discuss?
I completed this assignment individually and did not collaborate with classmates or other individuals. My use of ChatGPT is disclosed in Question 4.

## Requirements

### Overall

### 6. How many assignment points do you believe you completed?

11/10 (including one requested bonus point)
- 1/1 Styling
- 1/1 Re-used Component
- 1/1 Multiple pages
- 2/2 Interactivity
- 3/3 Advanced feature
- 2/2 Use of design/accessibility principle (1 base + 1 bonus)
- 1/2 Overall compelling submission (1 base; additional bonus left to instructor discretion)

### Part 1: Styling

### 7. Describe the styling you applied.
I used a dark navy background, warm gold accents, and light text to create a financial dashboard aesthetic. Georgia headings contrast with Arial body text, while rounded panels, consistent spacing, custom borders, and styled form controls distinguish the interface from default Angular styling.

### Part 2: Basic features

### 8. Re-usable components
The Header component provides shared navigation and a high-contrast toggle across both pages. The ResultCard component displays investment value, profit or loss, percentage return, and asset prices consistently in both the Simulator and Compare pages.

### 9. Pages
The Simulator page allows users to explore a hypothetical investment in Bitcoin, Ethereum, or Solana. The Compare page displays the outcomes of investing the same amount in all three assets on the same date, including a proportional bar chart.

### 10. Interactive features
Users can enter an investment amount, select a date from January 1, 2022 onward, choose an asset, and calculate a hypothetical investment outcome. They can also compare assets, navigate between pages, and toggle high-contrast mode. The application validates inputs and provides loading and error feedback.

### Part 3: Advanced feature

### 11. What advanced feature did your app implement?
MarketTimeMachine retrieves real historical cryptocurrency market data from the public Coinbase Exchange API, with CryptoCompare as a fallback. Each simulation requests prices for the selected asset on the investment date and the current UTC date. The comparison page performs these requests for all three assets. The app calculates hypothetical ending value by multiplying the initial investment by the ratio of the ending price to the starting price, then calculates profit or loss and percentage return. This integration makes the experience meaningful because users can explore actual historical market outcomes rather than fixed example data. The primary API uses daily opening prices rather than real-time quotes. Missing data and failed requests produce error messages. The simulation excludes fees and taxes.

### Part 4: Design & accessibility

### 12. Describe the design or accessibility principles.
I prioritized responsive design and accessibility because financial information should remain readable and usable across devices and for users with different visual needs. CSS Grid and media queries reorganize the form controls and result cards into a single column on narrow screens. The interface includes labeled inputs, visible keyboard focus indicators, a skip-to-content link, status messages, and a high-contrast mode. Profit and loss are communicated through numerical values as well as color, so users do not need to rely on color alone. These choices make the simulation easier to navigate and interpret.

## Testing
The development server and production build were successfully run during development. Manual checks included the Simulator, Compare, navigation, calculation results, comparison chart, high-contrast mode, invalid input handling, API error handling, and mobile layout. External market data availability can vary.

## Demo
The demo video is included in the submission ZIP file as `MarketTimeMachine_Demo.mov`.
