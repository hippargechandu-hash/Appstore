import "./Food.css";

export default function Food({ search = "" }) {
  const foodApps = [
    { id: 1, name: "Swiggy", img: "https://logo.clearbit.com/swiggy.com" },
    { id: 2, name: "Zomato", img: "https://logo.clearbit.com/zomato.com" },
    { id: 3, name: "Waitr", img: "https://img.icons8.com/color/96/meal.png" },
    { id: 4, name: "Domino's", img: "https://img.icons8.com/color/96/pizza.png" }
  ];

  const filteredApps = foodApps.filter(app =>
    app.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ul className="app-list">
      {filteredApps.length === 0 ? (
        <p className="empty">No apps found</p>
      ) : (
        filteredApps.map(app => (
          <li key={app.id} className="app-item">
            <img width={100} height={100} src={app.img} alt={app.name} />
            <p>{app.name}</p>
          </li>
        ))
      )}
    </ul>
  );
}