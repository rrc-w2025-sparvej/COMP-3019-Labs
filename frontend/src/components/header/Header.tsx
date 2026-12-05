import { Link } from "react-router-dom";
import {
    Show,
    SignInButton,
    SignOutButton,
    UserButton,
} from "@clerk/react";

function Header() {
    return (
        <header>
            <nav>
                <Link to="/">Employees</Link>
                <Link to="/organization">Organization</Link>

                <Show when="signed-out">
                    <SignInButton mode="modal">
                        <button>Sign In</button>
                    </SignInButton>
                </Show>

                <Show when="signed-in">
                    <UserButton />

                    <SignOutButton>
                        <button>Sign Out</button>
                    </SignOutButton>
                </Show>
            </nav>

            <img
                src="https://itsm-ace.ca/images/logo.svg"
                alt="Pixell River Financial logo"
            />

            <div>
                <h1>Pixell River Employee Directory</h1>
                <p>Welcome to the Pixell River Financial Employee Directory.</p>
            </div>
        </header>
    );
}

export default Header;