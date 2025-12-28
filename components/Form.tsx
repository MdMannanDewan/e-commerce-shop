import { useAppSelector } from "@/redux/store/hooks";
import Input from "./Input";

const Form = () => {
  const { data } = useAppSelector((state) => state.productData);
  return (
    <div>
      <form action="" method="post">
        <Input
          name="title"
          type="text"
          placeholder="Please add a title"
          value={data.title}
        />
        <Input
          name="price"
          type="number"
          placeholder="add price"
          value={data.price}
        />
        <Input
          name="stock"
          type="number"
          placeholder="Add stock"
          value={data.stock}
        />
        <Input
          name="brand"
          type="text"
          placeholder="Add brand"
          value={data.title}
        />
        <Input
          name="title"
          type="text"
          placeholder="Please add a title"
          value={data.title}
        />
        <Input
          name="title"
          type="text"
          placeholder="Please add a title"
          value={data.title}
        />
      </form>
    </div>
  );
};

export default Form;
