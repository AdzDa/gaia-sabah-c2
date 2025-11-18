export default function JSXExample(style) {
    const name = "Adzrul Danin";
    const age = 25;
    const isStudent = true;
    const skills = ["JavaScript", "Next.js", "React", "SpringBoot Java", "Figma", "TailwindCSS"];

    return (
        <div className={style.className}>
            <h1>Hello, my name is {name}</h1>
            <p>I am {age} years old.</p>
            <p>Am I a student? {isStudent ? "Yes" : "No"}</p>
            <div className="border-1 border-solid rounded-[4.5px] p-[20px]">
                <h2>My Skills:</h2>
                <div>
                    {skills.map((skill, index) => (
                        <div key={index}>                       
                            <div 
                                className="flex flex-row space-x-[5px] px-[15px] py-[10px] border-1 border-solid rounded-[4.5px]">
                                <p>{skill}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}