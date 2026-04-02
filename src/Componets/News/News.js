


export default function News({ search }) {

 const newsApps = [
  { id: 1, name: "ABC News", img: "https://img.icons8.com/color/96/abc-news.png" },
  { id: 2, name: "Way2News", img: "https://img.icons8.com/color/96/news.png" },
  { id: 3, name: "Google News", img: "https://img.icons8.com/color/96/google-news.png" },
  { id: 4, name: "BBC News", img: "https://img.icons8.com/color/96/bbc.png" },
  { id: 5, name: "Inshorts", img: "https://img.icons8.com/color/96/news-feed.png" },
  { id: 6, name: "Flipboard", img: "https://img.icons8.com/color/96/flipboard.png" },
  { id: 7, name: "SmartNews", img: "https://img.icons8.com/color/96/smart-news.png" },
  { id: 8, name: "CNN News", img: "https://img.icons8.com/color/96/cnn.png" },
];
  const filteredApps = newsApps.filter(app =>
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