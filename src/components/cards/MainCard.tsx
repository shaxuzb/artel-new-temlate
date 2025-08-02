import { FC } from "react";
import clsx from "clsx";
interface MainCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  [key: string]: any;
  hoverable?: boolean;
}
const MainCard: FC<MainCardProps> = ({
  children,
  className,
  hoverable,
  ...customAttribute
}) => {
  return (
    <div
      className={clsx(`rounded-lg  bg-card-base ${!!hoverable && "duration-200 hover:shadow-xl"}`, className)}
      {...customAttribute}
    >
      {children}
    </div>
  );
};

export default MainCard;
