export const ProfileDetails = () => {
    return (
        <div className="wrapper">
            <h1>Profile Details</h1>
            <div className="subtitle">Add your details to create a personal touch to your profile.</div>
            <div className="profile-picture">
                <label htmlFor="profile-picture">profile picture</label>
                <input type="image" alt="picture-user"/>
                <div className="text">Image must be below 1024x1024px. Use PNG or JPG format.</div>
            </div>
            <div className="wrapper-firstname">
                <label htmlFor="firstname">firstname*</label>
                <input type="text" />
            </div>
            <div className="wrapper-lastname">
                <label htmlFor="firstname">lastname*</label>
                <input type="text" />
            </div>
            <div className="wrapper-email">
                <label htmlFor="email">email</label>
                <input type="text" />
            </div>
            <button>save</button>
        </div>
    )
}