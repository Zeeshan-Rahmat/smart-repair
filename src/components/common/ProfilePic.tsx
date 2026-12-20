import { useAuth } from "../../contexts/AuthContext";

function nameToInitials(name: string) {
  const names = name.split(" ");
  return names.map((n) => n.charAt(0).toUpperCase()).join("");
}

function randomColorGenerator() {
  const red = Math.floor(Math.random() * 256);
  const green = Math.floor(Math.random() * 256);
  const blue = Math.floor(Math.random() * 256);
  return `rgb(${red}, ${green}, ${blue})`;
}

interface ProfilePicProps {
  size?: "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9" | "10";
  textSize?:
    | "xs"
    | "sm"
    | "lg"
    | "xl"
    | "2xl"
    | "3xl"
    | "4xl"
    | "5xl"
    | "6xl"
    | "7xl"
    | "8xl"
    | "9xl";
  onClick?: () => void;
}

const sizeMap: Record<string, string> = {
  "1": "w-4 h-4",
  "2": "w-6 h-6",
  "3": "w-8 h-8",
  "4": "w-10 h-10",
  "5": "w-12 h-12",
  "6": "w-14 h-14",
  "7": "w-16 h-16",
  "8": "w-20 h-20",
  "9": "w-24 h-24",
  "10": "w-28 h-28",
};

const ProfilePic = ({
  size = "2",
  textSize = "sm",
  onClick,
}: ProfilePicProps) => {
  const { user } = useAuth();

  const sizeClass = sizeMap[size];
  const textSizeClass = `text-${textSize}`;

  return (
    <div
      className={`flex items-center justify-center rounded-full font-semibold text-white cursor-pointer ${sizeClass} ${textSizeClass}`}
      style={{ backgroundColor: randomColorGenerator() }}
      onClick={onClick}
    >
      {user?.username ? nameToInitials(user.username) : "SR"}
    </div>
  );
};

export default ProfilePic;
