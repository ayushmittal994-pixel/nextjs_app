import Image from "next/image";
import img from "@/public/Tiger.jpg";
const Teams = () => {
  return (
    <>
    <h1>Hello Welcome Guys !!</h1>
    <Image src = {img} alt = "tiger" height={600} width = {600}  priority = {false} quality={100}/>
    </>
  )

};

export default Teams;
