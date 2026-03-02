import { render, screen, fireEvent, cleanup, waitFor } from "@testing-library/react";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { Form } from "./Form";

describe("components/Form", () => {
  const onSubmitMock = vi.fn(() => {});
  beforeEach(() => {
    cleanup();
  });
  it("loads and display", () => {
    render(<Form onSubmit={onSubmitMock} />);
    const fullName = "Thana";
    //Arrange
    const fullNameTextField = screen.getByRole("textbox", {
      name: "fullName",
    }) as HTMLInputElement;
    //Action
    fireEvent.change(fullNameTextField, { target: { value: fullName } });

    //Assert
    expect(fullNameTextField.value).toEqual(fullName);
  });

  it("should not call on submit function when form is invalid", async () => {
    render(<Form onSubmit={onSubmitMock} />);
    const fullName = "";
    //Arrange
    const fullNameTextField = screen.getByRole("textbox", {
      name: "fullName",
    }) as HTMLInputElement;
    const submitButton = screen.getByRole("button", { name: 'Submit'}) as HTMLButtonElement;
    //Action
    fireEvent.change(fullNameTextField, { target: { value: fullName } });
    fireEvent.blur(fullNameTextField);
    fireEvent.click(submitButton)

    //Assert
    await waitFor(() => {
        expect(onSubmitMock).not.toHaveBeenCalled();
    });
  });

  it("should call on submit function when clicked", async () => {
    render(<Form onSubmit={onSubmitMock} />);
    const fullName = "Thana";
    const email = 'Thana@email.com'
    const age = '22'
    const role = 'frontend'
    //Arrange
    const fullNameTextField = screen.getByRole("textbox", {name: "fullName",}) as HTMLInputElement;
    const emailTextField = screen.getByRole('textbox', {name: 'email'}) as HTMLInputElement
    const ageTextField = screen.getByRole('spinbutton',{name:'age'}) as HTMLInputElement
    const rolecombobox = screen.getByRole('combobox',{name:'role'}) as HTMLInputElement
    const submitButton = screen.getByRole("button", { name: 'Submit'}) as HTMLButtonElement;
    //Action
    fireEvent.change(fullNameTextField, { target: { value: fullName } });
    fireEvent.blur(fullNameTextField);
    fireEvent.change(emailTextField,{target: {value: email}})
    fireEvent.blur(emailTextField);
    fireEvent.change(ageTextField,{target: {value: age}})
    fireEvent.blur(ageTextField);
    fireEvent.change(rolecombobox,{target:{ value: role}})
    fireEvent.blur(rolecombobox);
    fireEvent.click(submitButton)

    //Assert
    await waitFor(() => {
        expect(onSubmitMock).toHaveBeenCalled();
        expect(onSubmitMock).toHaveBeenCalledWith({
            fullName: fullName,
            email: email,
            age: Number(age),
            role: role 
        })
    });
    
  });
});
