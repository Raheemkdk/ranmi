# Ranmi

**Explore schools. Understand your education. Navigate your new beginning.**

Ranmi is a full-stack educational transition platform designed to help international and immigrant families navigate the United States K-12 education system.

Moving to a new country often means navigating unfamiliar school systems, grade levels, academic expectations, and educational opportunities. Ranmi brings these resources together in one place, helping families make informed decisions and students prepare for their academic transition.

Built with Node.js, Express, MongoDB, and EJS, Ranmi integrates DistrictAPI for school discovery, OpenRouter for AI-powered grade matching, and structured curriculum data for academic preparation.

## 🔗 Live Application

[Explore Ranmi](https://ranmi.onrender.com/)

Create an account to explore schools, save schools of interest, and begin planning your educational transition.

<img width="2534" height="1291" alt="image" src="https://github.com/user-attachments/assets/3e6374e3-cb22-402c-a3e9-a5b3ed1e7d68" />

<img width="2559" height="1288" alt="image" src="https://github.com/user-attachments/assets/0caae570-99f4-4b77-9b59-bcf009ca9b50" />


## Features

### School Discovery

- **District Search:** Search for school districts across the United States by name.
- **District Information:** Explore school districts and view the schools within each district.
- **School Profiles:** View detailed school information, including location, grade levels, student enrollment, and available demographic information.
- **School Identification:** Retrieve individual school records using National Center for Education Statistics (NCES) identifiers.

### Academic Transition

- **AI-Powered Grade Matching:** Enter a student's previous country, grade level, and age to receive an estimated equivalent grade in the United States.
- **Curriculum Explorer:** Explore academic subjects and curriculum content organized by grade level.
- **Academic Preparation:** Understand what students are expected to learn before entering their new classrooms.
- **Educational Guidance:** Reduce uncertainty surrounding differences between international and American education systems.

### School Planning

- **Saved Schools:** Bookmark schools of interest and revisit them through a dedicated dashboard.
- **School Shortlisting:** Keep track of potential schools while researching educational options.
- **Persistent Data:** Store saved school information in MongoDB for future access.
- **School Management:** Add or remove schools from your saved collection as your preferences change.

### Accounts and Data Management

- **User Authentication:** Register, log in, and access authenticated features using Passport.js.
- **Database Integration:** Store user accounts, saved schools, and retrieved school information in MongoDB.
- **API Caching:** Store previously retrieved district and school information to reduce repeated external API requests and improve response times.
- **Dynamic Interface:** Display school information and academic resources through server-rendered pages and asynchronous API requests.

## Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript
- EJS
- Fetch API

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Passport.js
- bcrypt
- express-session
- dotenv

### APIs and Deployment

- DistrictAPI for school and district discovery
- OpenRouter for AI-powered grade matching
- Pennsylvania curriculum data for academic preparation
- MongoDB Atlas for cloud database hosting
- Render for application deployment

## How It Works

1. **Create an account.** Register and access your personal dashboard.
2. **Discover schools.** Search for a school district and explore its available schools.
3. **Review school information.** View enrollment, grade levels, location, and other available school details.
4. **Save schools.** Bookmark schools of interest for future consideration.
5. **Match your grade.** Enter your previous country, grade level, and age to estimate your corresponding U.S. grade.
6. **Explore the curriculum.** Review academic subjects and prepare for your new grade level.
7. **Plan your transition.** Return to your saved schools and continue researching your educational options.

### How School Discovery Works

1. Ranmi receives a school district search request from the user.
2. The server checks MongoDB for previously retrieved district information.
3. If no matching record exists, Ranmi requests district information from DistrictAPI.
4. Ranmi uses the district's NCES identifier to retrieve its associated schools.
5. Retrieved information is stored in MongoDB and displayed to the user.
6. Individual school profiles are retrieved and cached using the same approach.

This reduces unnecessary API requests and improves response times for repeated searches.

### How AI Grade Matching Works

1. The user enters their previous country, grade level, and age.
2. The backend validates the submitted information.
3. Ranmi sends a structured request to an AI model through OpenRouter.
4. The model returns an estimated U.S. grade equivalent in JSON format.
5. Ranmi displays the original grade, estimated U.S. grade, country, and typical age range.

Grade matching provides educational guidance rather than an official placement decision. Final grade placement depends on the receiving school district.


### Prerequisites

- Node.js
- npm
- MongoDB Atlas account
- DistrictAPI key
- OpenRouter API key

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Raheemkdk/ranmi.git
cd ranmi
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory:

```env
PORT=8080
MONGODB_URI=your-mongodb-connection-string
DISTRICT_API_KEY=your-district-api-key
GEMINI_API_KEY=your-openrouter-api-key
GEMINI_MODEL=your-openrouter-model-id
```

Keep your environment variables private and exclude your `.env` file from Git.

4. Start the server:

```bash
node server.js
```

5. Open the application:

```text
http://localhost:8080
```

### Development Mode

To run the application with automatic server restarts:

```bash
npm run node
```

## Why Ranmi?

International and immigrant families often encounter unfamiliar educational terminology, fragmented school information, and uncertainty about academic placement.

Ranmi was developed to address three core challenges:

- Finding and understanding schools in an unfamiliar education system.
- Identifying how previous academic experience translates to American grade levels.
- Preparing students for the subjects and academic expectations of their new classrooms.

The goal is to make educational transitions more accessible, organized, and informed.

## Future Improvements

- **Educational Resource Finder:** Help families locate tutoring centers, libraries, English language support, and community programs.
- **School Status Tracking:** Track schools as interested, researching, applied, or enrolled.
- **Personal Notes:** Allow families to record observations and questions about saved schools.
- **School Comparison:** Compare multiple schools based on enrollment, grade levels, demographics, and available resources.
- **Expanded Curriculum Coverage:** Support curriculum standards across additional U.S. states.
- **Multilingual Support:** Make the platform accessible to families who speak different languages.
- **Personalized Learning Recommendations:** Recommend academic preparation resources based on a student's grade and educational background.
- **Enrollment Guidance:** Provide district-specific enrollment requirements and document checklists.

## Credits & Acknowledgments

- [DistrictAPI](https://districtapi.dev/): School district and individual school information.
- [OpenRouter](https://openrouter.ai/): AI model integration for international grade matching.
- [Pennsylvania Department of Education](https://www.pa.gov/agencies/education.html): Pennsylvania educational standards and curriculum reference.
