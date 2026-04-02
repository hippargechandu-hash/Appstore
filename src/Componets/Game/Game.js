// import React from 'react'

// export default function Game() {

//   const gameApps = [
//     {
//       id: 1,
//       name: "PUBG",
//       img: "https://img.icons8.com/color/96/controller.png"
//     },
//     {
//       id: 2,
//       name: "Temple Run",
//       img: "https://img.icons8.com/color/96/controller.png"
//     },
//     {
//       id: 3,
//       name: "Driving Car",
//       img: "https://img.icons8.com/color/96/controller.png"
//     },
//     {
//       id: 4,
//       name: "Super Chef",
//       img: "https://img.icons8.com/color/96/controller.png"
//     }
//   ];

//   return (
//     <div>
//       <h2>Games</h2>

//       <ul className="app-list">
//         {gameApps.map(app => (
//           <li key={app.id} className="app-item">
//             <img src={app.img} alt={app.name} />
//             <p>{app.name}</p>
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }


export default function Game({ search }) {

 const gameApps = [
  { id: 1, name: "Subway Surfers", img: "https://img.icons8.com/color/96/subway-surfers.png" },
  { id: 2, name: "Crossy Road", img: "https://img.icons8.com/color/96/frog.png" },
  { id: 3, name: "Super Chef", img: "https://img.icons8.com/color/96/chef-hat.png" },
  { id: 4, name: "Angry Birds", img: "https://img.icons8.com/color/96/angry-birds.png" },
  { id: 5, name: "Hill Climb Racing 2", img: "https://img.icons8.com/color/96/racing-game.png" },
  { id: 6, name: "Temple Run", img: "https://img.icons8.com/color/96/running.png" },
  { id: 7, name: "Dr. Driving", img: "https://img.icons8.com/color/96/car.png" },
  { id: 8, name: "My Talking Tom", img: "https://img.icons8.com/color/96/cat.png" }
];
  const filteredApps = gameApps.filter(app =>
    app.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ul className="app-list">
      {filteredApps.map(app => (
        <li key={app.id} className="app-item">
          <img src={app.img} alt={app.name}/>
          <p>{app.name}</p>
        </li>
      ))}
    </ul>
  );
}