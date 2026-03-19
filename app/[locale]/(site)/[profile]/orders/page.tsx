import Cart from "@/components/Profile/Cart";
import Orders from "@/components/Profile/Orders";
import ProfileSidebar from "@/components/Profile/Sidebar";

const OrdersPage = () => {
  return (
    <div
      className={`vFlex md:hFlex justify-start items-start! py-4 gap-4 h-fit md:h-full md:min-h-screen`}
    >
      <ProfileSidebar />

      <Orders />
    </div>
  );
};

export default OrdersPage;
