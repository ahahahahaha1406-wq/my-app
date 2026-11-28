type UserProfileCardProps = {
    name: string;
    job: string;
    description: string;
};

export default function UserProfileCard({
    name,
    job,
    description
}:UserProfileCardProps) {
    return (
        <div className="profile-card">
            <img
            src="/profile.png"
            alt="My Profile"
            className="profile-image"
            />
            <h2> {name} </h2>
            <h3> {job} </h3>
            <p> {description} </p>

            <button> Подробнее обо мне </button>
        </div>
    );
}