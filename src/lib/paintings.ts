// CC0 open-access oil sketches from the National Gallery of Art, via Wikimedia Commons.
// One per weekday (index = Date#getDay()), like a morning brief.
export const paintings = [
  { src: "/paintings/3.jpg", caption: "View near Naples, Simon Denis, c. 1806" },
  { src: "/paintings/2.jpg", caption: "Study of Clouds over the Roman Campagna, Pierre-Henri de Valenciennes, c. 1782–1785" },
  { src: "/paintings/1.jpg", caption: "View of Bozen with a Painter, Jules Coignet, 1837. oil on paper on canvas" },
  { src: "/paintings/4.jpg", caption: "A View near Volterra, Jean-Baptiste-Camille Corot, 1838. oil on canvas" },
  { src: "/paintings/5.jpg", caption: "Santa Trinità dei Monti in the Snow, André Giroux, 1825–1830" },
  { src: "/paintings/6.jpg", caption: "View of Lake Nemi, Jules Coignet, 1843" },
  { src: "/paintings/7.jpg", caption: "Buildings at Tivoli, Jules Coignet, 1828" },
];

export const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

export const formatEdgeDate = (d: Date) =>
  `${String(d.getUTCDate()).padStart(2, "0")} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;

export const readingTime = (body: string) =>
  `${Math.max(1, Math.round(body.split(/\s+/).length / 230))} MIN READ`;
