import { Button } from "@/components/ui/button";

async function getStrapiData(path:string){
  const baseUrl = "http://localhost:1337";
  try{
    const response= await fetch(baseUrl + path )
    const data = await response.json();
    return data;
  }
  catch(error)
  {
    console.error("Error fetching data:", error);
    return null;
  }
}

export  default async function Home() {
    const strapiData = await getStrapiData("/api/home-page");
    console.log("Strapi Data:", strapiData);
    const { title, description } = strapiData?.data || {};
  
  return (
  

    <>
    <Button > Click Here</Button>
    <h1 className="text-6xl ">{title}</h1>
    <p>{description}</p>
    

    
        </>
  );
}
