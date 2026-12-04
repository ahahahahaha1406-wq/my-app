// import Counter from "./components/Counter";

// export default function Home() {
//     return (
//         <div>
//             <Counter/>
//         </div>
//     );
// }


// import Header from "./Components/Header";
// import Navbar from "./Components/Navbar";

// export default function Home() {
//   return (
//   <div>
//      <Header title="Welcome"/>
//   <Navbar name="Syimyk" age="67" />
//   </div>
//   );
// }


// import UserProfileCard from  "./components/UserProfileCard";

// export default function Home() {
//     return (
//         <div>
//             <UserProfileCard
//             name="Syimyk"
//             job="Начинающий разработчик 💻"
//             description="С понедельника точно начну новую жизнь"
//             />
//         </div>
//     );
// }


"use client";
import {useState} from "react";

export default function Home() {
    const [name, setName] = useState ("Aibegim");
    const [newName, setNewName] = useState ("");

        function changeName(){
            if(newName.trim() !== "") {
                setName(newName);
                setNewName("");
        }
    }
        return (
            <main className="container">
             <h1 className="title"> Мой профиль </h1>  

            <h2> Имя: {name}</h2>

            <input 
            className="input"
            type="text"
            placeholder="Введите новое имя"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            />
          <button className="button" onClick={changeName}>
            Изменить имя
          </button>
        </main>   
    );
}