import "../styles/Projects.css"

import Entry from "../components/entries/ProjectEntry"

export default function Projects() {
  return <main>
    <section className="proj-section">
      <div className="page-heading">
        <h1>Projects</h1>
        <h2>that I am proud of</h2>
      </div>
      <p>Ordered reverse-chronologically.</p>
      <ul className="proj-entries">
        <li>
          <Entry
            projectName="Chat App"
            projectLangs="CSS, JavaScript, EJS"
            projectTechs="ExpressJS, MongoDB, WebSockets, BCrypt"
            projectDesc="A chat app origianlly created as the Final Spring Project for both the Databases and Full-stack courses combined during the third semester of Keyin College's Software Development program. A program originally created by our team of three, credited tin the README.md file, transferred to a public repository by me. When started, connecting with different computers than the server allows each user to communicate with the others through text. The user interface communicates with the back-end, which sends and recieves data relating to messages and users from a MongoDB database in a live-updated, real-time application."
            gitButtonLink="https://github.com/ZCollier-dev/chat-app" />
        </li>
        <li>
          <Entry
            projectName="This Portfolio"
            projectLangs="HTML, CSS, TypeScript"
            projectTechs="Preact, GitHub Pages"
            projectDesc="The third portfolio I have created. The first was part of Keyin College's Software Development program during the second semester, while the second was an attempt which never got off the ground. Features automatic detection of your browser's preferred theme along with a switch to swap themes on command. Otherwise, it is a simple website."
            gitButtonLink="https://github.com/ZCollier-dev/portfolio-redux" />
        </li>
        <li>
          <Entry
            projectName="Blackjack"
            projectLangs="Python"
            projectTechs="PySide6, uv"
            projectDesc="A simple PySide6 card game made to learn the ins and outs of the technology. Uses Queue data structures in the form of Linked Lists for the deck of cards."
            gitButtonLink="https://github.com/ZCollier-dev/blackjack-app" />
        </li>
        <li>
          <Entry
            projectName="Airport Backend API"
            projectLangs="Java"
            projectTechs="Maven, Spring Boot, JUnit, Mockito, MySQL, BCrypt, Docker, AWS"
            projectDesc="The backend for the Software Design, Architecture and Testing (SDAT) course's Midterm and Final Sprints during the final semester at Keyin College's Software Development program. A system created by our team of three that sends and receives data about airports, aircrafts, arrivals, departures, and more. SQL database tables connect all data together. Includes tests and all wrapped in a Docker container. Originally hosted on AWS as part of the Final Sprint's requirements, but has since been taken down. A link to a video describing how the full project worked is in the project's README - I recorded the final part with AWS."
            gitButtonLink="https://github.com/ZCollier-dev/sdat-devops-zss-sprint-api" />
        </li>
        <li>
          <Entry
            projectName="Gym App"
            projectLangs="Java"
            projectTechs="PostgreSQL, BCrypt"
            projectDesc="The project made for the Java course's Final Sprint during the third semester at Keyin College's Software Development program. A CLI Gym App created by our team of three that sends and receives data to and from a PostgreSQL database, with data about users, workout classes, and memberships. Includes object, service, and DAO classes for each. A link to a video of the program running, as well as a list of each team member's contributions, can be found in the project's README."
            gitButtonLink="https://github.com/ZCollier-dev/java-final-sprint-w2025" />
        </li>
      </ul>
    </section>
  </main>
}
