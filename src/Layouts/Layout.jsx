import { Outlet, useNavigation } from "react-router-dom";
import Loading from "../Public-Components/Loading";

export default function Layout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";

  return (
    <>
      {isLoading && <Loading />}
      <Outlet />
    </>
  );
}