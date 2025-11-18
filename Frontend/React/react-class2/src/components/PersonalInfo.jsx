export default function PersonalInfo() {
    const hobbies = ["Reading", "Youtube", "Coding", "Gaming"];
    const favoriteLanguage = ["JavaScript", "Python", "Java"];

    return(
        <div className="p-[20px] border-1 border-solid rounded-[4.5px] flex flex-col space-y-[10px] items-center">
            <h1>Personal Information</h1>

            <img src="./neko.png" alt="Profile" className="rounded-full w-[100px] h-[100px]"/>

            <h2 className="font-bold">Adzrul Danin</h2>

            <div className="w-[500px] border-1 border-solid rounded-[4.5px] p-[10px] flex flex-col space-y-[10px]">
                <h3>Favorite Programming Language:</h3>
                <div className="flex flex-row space-x-[10px] items-center justify-center">
                    {favoriteLanguage.map((language, index) => (
                        <div key={index}
                        className="border-1 border-solid rounded-[4.5px] p-[10px]"
                        >{language}</div>
                    ))}
                </div>
            
            </div>

            <div className="w-[500px] border-1 border-solid rounded-[4.5px] p-[10px] flex flex-col space-y-[10px]">
                <h3>Hobbies:</h3>
                <div className="flex flex-row space-x-[10px] items-center justify-center">
                    {hobbies.map((hobby, index) => (
                        <div key={index}
                        className="border-1 border-solid rounded-[4.5px] p-[10px]"
                        >{hobby}</div>
                    ))}
                </div>
            </div>
        </div>
    );
}