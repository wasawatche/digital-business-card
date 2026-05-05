export default function Info() {
    return (
        <header>
            <img className="profile-pic" src="/src/assets/user-blue-gradient.jpg" alt="Profile Picture"/>
            <h1 className="name">John Doe</h1>
            <p className="role">Software Engineer</p>
            <p className="url">johndoe.website</p>
            <div className="contacts">
                <button className="email-button">Email</button>
                <button className="linkedin-button">LinkedIn</button>
            </div>
        </header>
    )
}