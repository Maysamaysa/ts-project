import { render, screen, fireEvent, cleanup} from "@testing-library/react";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { List } from "./List"

describe('/components/List', () => {
    
    type ListProps =  {
        fullName?: string;
        email?: string;
        age?: number;
        role?: string;
    }

    const DeleteMock = vi.fn();
    const EditMock = vi.fn();
    const ListItem : ListProps= {
        fullName :"Thana",
        email: "rr@gmail.com",
        age:20,
        role: "frontend"
    }
    const ListMock = [ListItem] as ListProps[];

    beforeEach(() => {
        cleanup()
        render(<List items={ListMock} onDelete={DeleteMock} onEdit={EditMock}/>)
    })
    it('load and display', () => {

        const ListHead = screen.getByRole('heading',{ name: "List"})

        expect(ListHead).toBeDefined()
    })

    it('should not load when no data',() =>{
        const ListMockEmpty = [] as ListProps[];
        cleanup()
        render(<List items={ListMockEmpty} onDelete={DeleteMock} onEdit={EditMock}/>)

        const ListHead = screen.queryByRole('heading',{ name: "List"})

        expect(ListHead).toBeNull()
    })

    it('should show correct data of the list', () =>{
        const allFullName = screen.getAllByRole('paragraph', {name:'FullName'})
        const emailList = screen.getAllByRole('paragraph',{ name:'Email'})
        const ageList = screen.getAllByRole('paragraph',{ name:'Age'})
        const roleList = screen.getAllByRole('paragraph',{ name:'Role'})

        expect(allFullName[0].textContent).toBe('Full Name: '+ListItem.fullName)
        expect(emailList[0].textContent).toBe('Email: '+ListItem.email)
        expect(ageList[0].textContent).toBe('Age: '+ListItem.age)
        expect(roleList[0].textContent).toBe('Role: '+ListItem.role)

    })

    it('should call Delete func when delete button clicked',() => {
        const DeleteButton = screen.getByRole('button', { name:'Delete'}) as HTMLButtonElement

        fireEvent.click(DeleteButton)

        expect(DeleteMock).toBeCalled()
    })

    it('should call Edit func when Edit button clicked',() => {
        const EditButton = screen.getByRole('button', { name:'Edit'}) as HTMLButtonElement

        fireEvent.click(EditButton)

        expect(EditMock).toBeCalled()
    })
});