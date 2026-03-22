import OrderDetails from "@/components/Order/OrderDetails";
import ProfileSidebar from "@/components/Profile/Sidebar";

const OrderDetailsPage = () => {
  return (
    <div
      className={`vFlex md:hFlex justify-start items-start! py-4 gap-4 h-fit md:h-full md:min-h-screen`}
    >
      <ProfileSidebar />

      <OrderDetails />
    </div>
  );
};

export default OrderDetailsPage;
