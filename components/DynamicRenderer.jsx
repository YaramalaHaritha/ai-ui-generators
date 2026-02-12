import Navbar from "@/components/Navbar";
import Card from "@/components/Card";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Sidebar from "@/components/Sidebar";
import Modal from "@/components/Modal";
import Table from "@/components/Table";

const componentMap = {
  Navbar,
  Card,
  Button,
  Input,
  Sidebar,
  Modal,
  Table
};

export default function DynamicRenderer({ plan }) {
  if (!plan || !plan.components) return null;

  return (
    <>
      {plan.components.map((item, index) => {
        const Component = componentMap[item.type];
        if (!Component) return null;

        // If it's Card, wrap in flex container later
        return <Component key={index} {...item.props} />;
      })}
    </>
  );
}


