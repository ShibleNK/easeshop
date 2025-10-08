import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
    title: "EaseShop - Admin",
    description: "EaseShop - Admin",
};

export default function RootAdminLayout({ children }) {

    return (
        <>
            <AdminLayout>
                {children}
            </AdminLayout>
        </>
    );
}
