// import Social from './Componets/Food/Social/Social.js';
// import React,{useState} from 'react';
// import './App.css';
// function App() {
//   const nav=[{
//     Id:1,
//     name:"Social"
//   },
//   {
//     Id:1,
//     name:"Games"
//   },
//   {
//     Id:1,
//     name:"News"
//   },
//   {
//     Id:1,
//     name:"Food"
//   }]

//   const UI=[{Id:1,name:<Social/>},
//           {Id:1,name:<Social/>},
//          {Id:1,name:<Social/>},
//          {Id:1,name:<Social/>},
//   ]
  


//   return (
//    <>
//   <h1>App Store</h1>


//    <Social/>
  
//    </>
//   );
// }

// export default App;









// import React, { useState } from 'react';

// import Food from './Componets/Food/Food.js';
// import Game from './Componets/Game/Game.js';
// import News from './Componets/News/News.js';
// import Social from './Componets/Food/Social/Social.js';
// import './App.css';

// function App() {

//   // tab state
//   const [activeTab, setActiveTab] = useState("Social");

//   // navigation order
//   const nav = [
//     { id: 1, name: "Social" },
//     { id: 2, name: "Games" },
//     { id: 3, name: "News" },
//     { id: 4, name: "Food" }
//   ];

//   return (
//     <div className="container">

//       <h1>App Store</h1>

//       {/* Search input */}
//       <input placeholder="Search apps..." />

//       {/* Navigation Tabs */}
//       <ul className="nav-list">
//         {nav.map(item => (
//           <li
//             key={item.id}
//             onClick={() => setActiveTab(item.name)}
//             style={{
//               cursor: "pointer",
//               fontWeight: activeTab === item.name ? "bold" : "normal"
//             }}
//           >
//             {item.name}
//           </li>
//         ))}
//       </ul>

//       {/* Component Switching */}
//       {/* {activeTab === "Social" && <Social />} */}
//     {activeTab === "Social" && <Social search={search} />}
// {activeTab === "Games" && <Game search={search} />}
// {activeTab === "News" && <News search={search} />}
// {activeTab === "Food" && <Food search={search} />}
//     </div>
//   );
// }

// export default App;




import React, { useState } from 'react';
import Social from './Componets/Food/Social/Social.js';
import Game from './Componets/Game/Game.js';
import News from './Componets/News/News.js';
import Food from './Componets/Food/Food.js';
import './App.css';

function App() {
  
  const [activeTab, setActiveTab] = useState("Social");
  const [search, setSearch] = useState("");

  const nav = [
    { id: 1, name: "Social" },
    { id: 2, name: "Games" },
    { id: 3, name: "News" },
    { id: 4, name: "Food" }
  ];

  return (
    <div className="container">
      <h1>App Store</h1>

      {/* Search input */}
      <input
        type="text"
        placeholder="Search apps..."
        value={search}                  
        onChange={(e) => setSearch(e.target.value)} 
        className="search"
      />

      {/* Navigation Tabs */}
      <p className="nav-list">
        
        {nav.map(item => (
          <li
            key={item.id}
            onClick={() => setActiveTab(item.name)}
            className={activeTab === item.name ? "active" : ""}
          >
            {item.name}
          </li>
        ))}
      </p>

  
      {activeTab === "Social" && <Social search={search} />}
      {activeTab === "Games" && <Game search={search} />}
      {activeTab === "News" && <News search={search} />}
      {activeTab === "Food" && <Food search={search} />}
    </div>
  );
}

export default App;