import Link from "next/link";

const HeaderLanding = () => {

    return (
        <div className="bg-[#17494c]">
            <header className="flex justify-between max-w-4xl  mx-auto text-white py-5 items-center">
                            <h2 className="text-2xl">
                Zendezk
            </h2>
            <menu>
                <ul className="flex gap-16 items-center">
                    <li>
                        <Link href="#">
                            A
                        </Link>
                    </li>

                    <li>
                        <Link href="#">
                            B
                        </Link>
                    </li>

                    <li>
                        <Link href="#">
                            C
                        </Link>
                    </li>

                    <li>
                        <Link href="#">
                            D
                        </Link>
                    </li>

                    <li className="bg-[#e4f0d3] p-3 text-[#00363e] font-bold">
                        <Link href="#">
                            E
                        </Link>
                    </li>


                </ul>
            </menu>
            </header>

        </div>

    );
}

export default HeaderLanding;