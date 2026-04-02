// import React from 'react'

// function Social() {

//   const socialApps = [
//     {
//       id: 1,
//       name: "Facebook",
//       img: "https://img.icons8.com/color/96/facebook.png"
//     },
//     {
//       id: 2,
//       name: "WhatsApp",
//       img: "https://img.icons8.com/color/96/whatsapp.png"
//     },
//     {
//       id: 3,
//       name: "Instagram",
//       img: "https://img.icons8.com/color/96/instagram-new.png"
//     },
//     {
//       id: 4,
//       name: "LinkedIn",
//       img: "https://img.icons8.com/color/96/linkedin.png"
//     }
//   ];

//   return (
//     <div>
//       <h2>Social Apps</h2>

//       <ul className="app-list">
//         {socialApps.map(app => (
//           <li key={app.id} className="app-item">
//             <img src={app.img} alt={app.name} />
//             <p>{app.name}</p>
//           </li>
//         ))}
//       </ul>
//     </div>
//   )
// }

// export default Social;


export default function Social({ search = "" }) {

 const socialApps = [
  { id: 1, name: "Facebook", img: "https://img.icons8.com/color/96/facebook.png" },
  { id: 2, name: "WhatsApp", img: "https://img.icons8.com/color/96/whatsapp.png" },
  { id: 3, name: "Instagram", img: "https://img.icons8.com/color/96/instagram-new.png" },
  { id: 4, name: "LinkedIn", img: "https://img.icons8.com/color/96/linkedin.png" },
  { id: 5, name: "Messenger", img: "https://img.icons8.com/color/96/facebook-messenger.png" },
  { id: 6, name: "Snapchat", img: "https://img.icons8.com/color/96/snapchat.png" },
  { id: 7, name: "Twitter", img: "https://img.icons8.com/color/96/twitter--v1.png" },
  { id: 8, name: "Telegram", img: "https://img.icons8.com/color/96/telegram-app.png" }
];

  const filteredApps = socialApps.filter(app =>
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