import { Flower } from "@/modules/index/ui/components/flower";

interface Props {
    children: React.ReactNode
}

export default function IndexLayout({ children }: Props) {
    return (
        <div className="flex items-center justify-around">
            {children}
            <Flower/>
        </div>
    );


}