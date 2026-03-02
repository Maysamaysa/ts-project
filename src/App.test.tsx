import {
  render,
  screen,
  fireEvent,
  cleanup,
  waitFor,
} from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import App from "./App";

describe("/App", () => {
  type ListProps = {
    fullName?: string;
    email?: string;
    age?: number;
    role?: string;
  };

  const ListItem: ListProps = {
    fullName: "Thana",
    email: "rr@gmail.com",
    age: 20,
    role: "frontend",
  };
  beforeEach(() => {
    cleanup();
  });
  it("load and display", () => {
    render(<App />);

    const FormHeading = screen.getByRole("heading", { name: "Form" });

    expect(FormHeading).toBeDefined();
  });

  it("should add to the list when submit correct", async () => {
    render(<App />);
    //Arrange

    const fullNameTextField = screen.getByRole("textbox", {
      name: "fullName",
    }) as HTMLInputElement;
    const emailTextField = screen.getByRole("textbox", {
      name: "email",
    }) as HTMLInputElement;
    const ageTextField = screen.getByRole("spinbutton", {
      name: "age",
    }) as HTMLInputElement;
    const rolecombobox = screen.getByRole("combobox", {
      name: "role",
    }) as HTMLInputElement;
    const submitButton = screen.getByRole("button", {
      name: "Submit",
    }) as HTMLButtonElement;
    //Action
    fireEvent.change(fullNameTextField, {
      target: { value: ListItem.fullName },
    });
    fireEvent.change(emailTextField, { target: { value: ListItem.email } });
    fireEvent.change(ageTextField, { target: { value: ListItem.age } });
    fireEvent.change(rolecombobox, { target: { value: ListItem.role } });
    fireEvent.click(submitButton);

    await waitFor(() => {}, { timeout: 2000 });

    const allFullName = screen.getAllByRole("paragraph", { name: "FullName" });

    const fullNameList = screen.getByRole("paragraph", {
      name: "FullName",
    }).textContent;
    const emailList = screen.getByRole("paragraph", {
      name: "Email",
    }).textContent;
    const ageList = screen.getByRole("paragraph", { name: "Age" }).textContent;
    const roleList = screen.getByRole("paragraph", {
      name: "Role",
    }).textContent;

    expect(allFullName[0].textContent).toBe("Full Name: " + ListItem.fullName);
    expect(fullNameList).toBe("Full Name: " + ListItem.fullName);
    expect(emailList).toBe("Email: " + ListItem.email);
    expect(ageList).toBe("Age: " + ListItem.age);
    expect(roleList).toBe("Role: " + ListItem.role);

    //Assert
  });

  it("should edit the data when edit button clicked", async () => {
    render(<App />);

    const fullNameTextField = screen.getByRole("textbox", {
      name: "fullName",
    }) as HTMLInputElement;
    const emailTextField = screen.getByRole("textbox", {
      name: "email",
    }) as HTMLInputElement;
    const ageTextField = screen.getByRole("spinbutton", {
      name: "age",
    }) as HTMLInputElement;
    const rolecombobox = screen.getByRole("combobox", {
      name: "role",
    }) as HTMLInputElement;
    const submitButton = screen.getByRole("button", {
      name: "Submit",
    }) as HTMLButtonElement;
    //Action
    fireEvent.change(fullNameTextField, {
      target: { value: ListItem.fullName },
    });
    fireEvent.change(emailTextField, { target: { value: ListItem.email } });
    fireEvent.change(ageTextField, { target: { value: ListItem.age } });
    fireEvent.change(rolecombobox, { target: { value: ListItem.role } });
    fireEvent.click(submitButton);

    await waitFor(() => {}, { timeout: 2000 });

    //Action
    fireEvent.change(fullNameTextField, {
      target: { value: "name2" },
    });
    fireEvent.change(emailTextField, { target: { value: "Name2@gmail.com" } });
    fireEvent.change(ageTextField, { target: { value: 24 } });
    fireEvent.change(rolecombobox, { target: { value: "backend" } });
    fireEvent.click(submitButton);

    await waitFor(() => {}, { timeout: 2000 });

    // const allFullName = screen.getAllByRole('paragraph', {name:'FullName'})

    let fullNameList = screen.getAllByRole("paragraph", {
      name: "FullName",
    });
    const emailList = screen.getAllByRole("paragraph", {
      name: "Email",
    });
    const ageList = screen.getAllByRole("paragraph", { name: "Age" });
    const roleList = screen.getAllByRole("paragraph", {
      name: "Role",
    });

    // expect(allFullName[0].textContent).toBe('Full Name: '+ListItem.fullName)
    expect(fullNameList[0].textContent).toBe("Full Name: " + ListItem.fullName);
    expect(emailList[0].textContent).toBe("Email: " + ListItem.email);
    expect(ageList[0].textContent).toBe("Age: " + ListItem.age);
    expect(roleList[0].textContent).toBe("Role: " + ListItem.role);

    const EditButton = screen.getAllByRole("button", {
      name: "Edit",
    });

    fireEvent.click(EditButton[0]);

    await waitFor(() => {}, { timeout: 2000 });

    //new data
    fireEvent.change(fullNameTextField, { target: { value: "newName" } });
    fireEvent.click(submitButton);

    await waitFor(() => {
        fullNameList = screen.getAllByRole("paragraph", {
      name: "FullName",
    })
        expect(fullNameList[0].textContent).toBe("Full Name: " + 'newName');
    });
  });

  it('should delete data when delete button is click',async() => {
    render(<App />);

    const fullNameTextField = screen.getByRole("textbox", {
      name: "fullName",
    }) as HTMLInputElement;
    const emailTextField = screen.getByRole("textbox", {
      name: "email",
    }) as HTMLInputElement;
    const ageTextField = screen.getByRole("spinbutton", {
      name: "age",
    }) as HTMLInputElement;
    const rolecombobox = screen.getByRole("combobox", {
      name: "role",
    }) as HTMLInputElement;
    const submitButton = screen.getByRole("button", {
      name: "Submit",
    }) as HTMLButtonElement;
    //Action
    fireEvent.change(fullNameTextField, {
      target: { value: ListItem.fullName },
    });
    fireEvent.change(emailTextField, { target: { value: ListItem.email } });
    fireEvent.change(ageTextField, { target: { value: ListItem.age } });
    fireEvent.change(rolecombobox, { target: { value: ListItem.role } });
    fireEvent.click(submitButton);

    await waitFor(() => {}, { timeout: 2000 });

    //Action
    fireEvent.change(fullNameTextField, {
      target: { value: "name2" },
    });
    fireEvent.change(emailTextField, { target: { value: "Name2@gmail.com" } });
    fireEvent.change(ageTextField, { target: { value: 24 } });
    fireEvent.change(rolecombobox, { target: { value: "backend" } });
    fireEvent.click(submitButton);

    await waitFor(() => {}, { timeout: 2000 });

    // const allFullName = screen.getAllByRole('paragraph', {name:'FullName'})

    const allFullName = screen.getAllByRole('paragraph', {name:'FullName'})
    const emailList = screen.getAllByRole('paragraph',{ name:'Email'})
    const ageList = screen.getAllByRole('paragraph',{ name:'Age'})
    const roleList = screen.getAllByRole('paragraph',{ name:'Role'})

    expect(allFullName[0].textContent).toBe('Full Name: '+ListItem.fullName)
    expect(emailList[0].textContent).toBe('Email: '+ListItem.email)
    expect(ageList[0].textContent).toBe('Age: '+ListItem.age)
    expect(roleList[0].textContent).toBe('Role: '+ListItem.role)


    const DeleteButton = screen.getAllByRole("button", {
      name: "Delete",
    })

    fireEvent.click(DeleteButton[0]);

    await waitFor(() => {}, { timeout: 2000 });

    const fullNameDel = screen.queryByRole("paragraph",{name:"Full Name: " + ListItem.fullName})
    expect(fullNameDel).toBeNull()

    expect(allFullName[1].textContent).toBe('Full Name: name2')

  })

  it('should add data to trash can when delete button is click',async() => {
    render(<App />);

    const fullNameTextField = screen.getByRole("textbox", {
      name: "fullName",
    }) as HTMLInputElement;
    const emailTextField = screen.getByRole("textbox", {
      name: "email",
    }) as HTMLInputElement;
    const ageTextField = screen.getByRole("spinbutton", {
      name: "age",
    }) as HTMLInputElement;
    const rolecombobox = screen.getByRole("combobox", {
      name: "role",
    }) as HTMLInputElement;
    const submitButton = screen.getByRole("button", {
      name: "Submit",
    }) as HTMLButtonElement;
    //Action
    fireEvent.change(fullNameTextField, {
      target: { value: ListItem.fullName },
    });
    fireEvent.change(emailTextField, { target: { value: ListItem.email } });
    fireEvent.change(ageTextField, { target: { value: ListItem.age } });
    fireEvent.change(rolecombobox, { target: { value: ListItem.role } });
    fireEvent.click(submitButton);

    await waitFor(() => {}, { timeout: 2000 });

    //Action
    fireEvent.change(fullNameTextField, {
      target: { value: "name2" },
    });
    fireEvent.change(emailTextField, { target: { value: "Name2@gmail.com" } });
    fireEvent.change(ageTextField, { target: { value: 24 } });
    fireEvent.change(rolecombobox, { target: { value: "backend" } });
    fireEvent.click(submitButton);

    await waitFor(() => {}, { timeout: 2000 });

    // const allFullName = screen.getAllByRole('paragraph', {name:'FullName'})

    const allFullName = screen.getAllByRole('paragraph', {name:'FullName'})
    const emailList = screen.getAllByRole('paragraph',{ name:'Email'})
    const ageList = screen.getAllByRole('paragraph',{ name:'Age'})
    const roleList = screen.getAllByRole('paragraph',{ name:'Role'})

    expect(allFullName[0].textContent).toBe('Full Name: '+ListItem.fullName)
    expect(emailList[0].textContent).toBe('Email: '+ListItem.email)
    expect(ageList[0].textContent).toBe('Age: '+ListItem.age)
    expect(roleList[0].textContent).toBe('Role: '+ListItem.role)


    const DeleteButton = screen.getAllByRole("button", {
      name: "Delete",
    })

    fireEvent.click(DeleteButton[0]);

    await waitFor(() => {}, { timeout: 2000 });

    const fullNameDel = screen.queryByRole("paragraph",{name:"Full Name: " + ListItem.fullName})
    expect(fullNameDel).toBeNull()

    expect(allFullName[1].textContent).toBe('Full Name: name2')

    const showTrashbutton = screen.getByRole('button',{ name: 'Show Trash'}) as HTMLButtonElement

    fireEvent.click(showTrashbutton)

    const deleteTrash = screen.getAllByRole('paragraph',{ name: 'FullNameTrash'})

    expect(deleteTrash[0].textContent).toBe('Full Name: '+ListItem.fullName)
    // screen.debug()
  })

  it('should show and hide Trash when Trash button is clicked',async() => {
    render(<App />);

    const fullNameTextField = screen.getByRole("textbox", {
      name: "fullName",
    }) as HTMLInputElement;
    const emailTextField = screen.getByRole("textbox", {
      name: "email",
    }) as HTMLInputElement;
    const ageTextField = screen.getByRole("spinbutton", {
      name: "age",
    }) as HTMLInputElement;
    const rolecombobox = screen.getByRole("combobox", {
      name: "role",
    }) as HTMLInputElement;
    const submitButton = screen.getByRole("button", {
      name: "Submit",
    }) as HTMLButtonElement;
    //Action
    fireEvent.change(fullNameTextField, {
      target: { value: ListItem.fullName },
    });
    fireEvent.change(emailTextField, { target: { value: ListItem.email } });
    fireEvent.change(ageTextField, { target: { value: ListItem.age } });
    fireEvent.change(rolecombobox, { target: { value: ListItem.role } });
    fireEvent.click(submitButton);

    await waitFor(() => {}, { timeout: 2000 });

    const DeleteButton = screen.getAllByRole("button", {
      name: "Delete",
    })

    fireEvent.click(DeleteButton[0]);

    await waitFor(() => {}, { timeout: 2000 });

    const ShowTrashButton = screen.getByRole("button", {name:"Show Trash"}) as HTMLButtonElement

    fireEvent.click(ShowTrashButton)

    await waitFor(() => {}, { timeout: 2000 });

    const TrashHeading = screen.getByRole("heading",{ name: "Trash Can"})

    expect(TrashHeading).toBeDefined()

    const HideTrashButton = screen.getByRole("button", {name:"Hide Trash"}) as HTMLButtonElement

    fireEvent.click(HideTrashButton)

    await waitFor(() => {}, { timeout: 2000 });

    const TrashHeadingAfter = screen.queryByRole("heading",{ name: "Trash Can"})

    expect(TrashHeadingAfter).toBeNull()
  })

  it('should clear all data in Trash when Clear button is clicked',async() => {
    render(<App />);

    const fullNameTextField = screen.getByRole("textbox", {
      name: "fullName",
    }) as HTMLInputElement;
    const emailTextField = screen.getByRole("textbox", {
      name: "email",
    }) as HTMLInputElement;
    const ageTextField = screen.getByRole("spinbutton", {
      name: "age",
    }) as HTMLInputElement;
    const rolecombobox = screen.getByRole("combobox", {
      name: "role",
    }) as HTMLInputElement;
    const submitButton = screen.getByRole("button", {
      name: "Submit",
    }) as HTMLButtonElement;
    //Action
    fireEvent.change(fullNameTextField, {
      target: { value: ListItem.fullName },
    });
    fireEvent.change(emailTextField, { target: { value: ListItem.email } });
    fireEvent.change(ageTextField, { target: { value: ListItem.age } });
    fireEvent.change(rolecombobox, { target: { value: ListItem.role } });
    fireEvent.click(submitButton);

    await waitFor(() => {}, { timeout: 2000 });

    const DeleteButton = screen.getAllByRole("button", {
      name: "Delete",
    })

    fireEvent.click(DeleteButton[0]);

    await waitFor(() => {}, { timeout: 2000 });

    const ShowTrashButton = screen.getByRole("button", {name:"Show Trash"}) as HTMLButtonElement

    fireEvent.click(ShowTrashButton)

    await waitFor(() => {}, { timeout: 2000 });

    const ClearTrashButton = screen.getByRole("button", {name:"Clear"}) as HTMLButtonElement

    fireEvent.click(ClearTrashButton)

    await waitFor(() => {}, { timeout: 2000 });

    const TrashHeadingAfter = screen.queryByRole("heading",{ name: "Trash Can"})

    expect(TrashHeadingAfter).toBeNull()
  })

  it('should restore data from Trash to List when Restore button is clicked',async() => {
    render(<App />);

    const fullNameTextField = screen.getByRole("textbox", {
      name: "fullName",
    }) as HTMLInputElement;
    const emailTextField = screen.getByRole("textbox", {
      name: "email",
    }) as HTMLInputElement;
    const ageTextField = screen.getByRole("spinbutton", {
      name: "age",
    }) as HTMLInputElement;
    const rolecombobox = screen.getByRole("combobox", {
      name: "role",
    }) as HTMLInputElement;
    const submitButton = screen.getByRole("button", {
      name: "Submit",
    }) as HTMLButtonElement;
    //Action
    fireEvent.change(fullNameTextField, {
      target: { value: ListItem.fullName },
    });
    fireEvent.change(emailTextField, { target: { value: ListItem.email } });
    fireEvent.change(ageTextField, { target: { value: ListItem.age } });
    fireEvent.change(rolecombobox, { target: { value: ListItem.role } });
    fireEvent.click(submitButton);

    await waitFor(() => {}, { timeout: 2000 });

    const DeleteButton = screen.getAllByRole("button", {
      name: "Delete",
    })

    fireEvent.click(DeleteButton[0]);

    await waitFor(() => {}, { timeout: 2000 });

    const ShowTrashButton = screen.getByRole("button", {name:"Show Trash"}) as HTMLButtonElement

    fireEvent.click(ShowTrashButton)

    await waitFor(() => {}, { timeout: 2000 });

    const RestoreButton = screen.getByRole("button", {name:"Restore"}) as HTMLButtonElement

    fireEvent.click(RestoreButton)

    await waitFor(() => {}, { timeout: 2000 });

    const fullNameList = screen.getByRole("paragraph", {
      name: "FullName",
    }).textContent;

    expect(fullNameList).toBe("Full Name: " + ListItem.fullName);
  })
});
