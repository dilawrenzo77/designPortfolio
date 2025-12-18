import { FiInstagram } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaDiscord } from "react-icons/fa";

export default function Contacts() {
    return <>
        <div>
            <div>
                <div>
                    <FaGithub size={20}/>
                    <p>Github</p>
                </div>
                <div>
                    <FaLinkedin size={20}/>
                    <p>Github</p>
                </div>
                <div>
                    <FaDiscord  size={20}/>
                    <p>Github</p>
                </div>
                <div>
                    <FiInstagram size={20}/>
                    <p>Github</p>
                </div>
            </div>
        </div>
    </>
};
