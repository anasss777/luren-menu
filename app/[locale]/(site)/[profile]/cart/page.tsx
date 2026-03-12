import Cart from "@/components/Profile/Cart";
import ProfileSidebar from "@/components/Profile/Sidebar";

const CartPage = () => {
  return (
    <div
      className={`vFlex md:hFlex justify-start py-4 px-2 gap-4 h-fit md:h-screen`}
    >
      <ProfileSidebar />

      <Cart />
    </div>
  );
};

export default CartPage;
