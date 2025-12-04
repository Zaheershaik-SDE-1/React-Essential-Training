async function  getData(params) {
  const res = await fetch("https://snowtooth-hotel-api.fly.dev");
  return res.json();
}

function HotelBlock({name})
{
  return(
     <div>
         <h2>{name}</h2>
     </div>
  )
}

export default async function Page() {

  const data = await getData();
  return (
    <main>
      <div>
        <h1>Hotel Details</h1>
        <div> {data.map((hotel)=>(<HotelBlock key={hotel.id} name={hotel.name}/>))}</div>
      </div>
    </main>
  );
}
