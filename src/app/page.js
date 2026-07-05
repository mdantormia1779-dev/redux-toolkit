import Image from "next/image";
import Counter from "./Components/Counters/Counter";
import Post from "./Components/Post/Post";

export default function Home() {
  return (
    <div>
      <Counter></Counter>
      <Post></Post>
    </div>
  );
}
