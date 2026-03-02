import { render, screen, fireEvent, cleanup} from "@testing-library/react";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { Trash } from "./Trash"

describe('/components/Trash', () => {
    
    type TrashProps =  {
        fullName?: string;
        email?: string;
        age?: number;
        role?: string;
    }

    const RestoreMock = vi.fn();
    const ClearTrashMock = vi.fn();
    const TrashItem : TrashProps= {
        fullName :"Thana",
        email: "rr@gmail.com",
        age:20,
        role: "frontend"
    }
    const TrashMock = [TrashItem] as TrashProps[];

    beforeEach(() => {
        cleanup()
        render(<Trash items={TrashMock} onRestore={RestoreMock} onClearTrash={ClearTrashMock}/>)
    })

    it('load and display', () => {

        const TrashHead = screen.getByRole('heading',{ name: "Trash Can"})

        expect(TrashHead).toBeDefined()
    })

    it('should not load when no data',() =>{
        const TrashMockEmpty = [] as TrashProps[];
        cleanup()
        render(<Trash items={TrashMockEmpty} onRestore={RestoreMock} onClearTrash={ClearTrashMock}/>)

        const TrashHead = screen.queryByRole('heading',{ name: "Trash Can"})

        expect(TrashHead).toBeNull()
    })

    it('should show correct data of the Trash', () =>{
        const allFullName = screen.getAllByRole('paragraph', {name:'FullNameTrash'})
        const emailTrash = screen.getAllByRole('paragraph',{ name:'EmailTrash'})
        const ageTrash = screen.getAllByRole('paragraph',{ name:'AgeTrash'})
        const roleTrash = screen.getAllByRole('paragraph',{ name:'RoleTrash'})

        expect(allFullName[0].textContent).toBe('Full Name: '+TrashItem.fullName)
        expect(emailTrash[0].textContent).toBe('Email: '+TrashItem.email)
        expect(ageTrash[0].textContent).toBe('Age: '+TrashItem.age)
        expect(roleTrash[0].textContent).toBe('Role: '+TrashItem.role)

    })

    it('should call Restore func when Restore button clicked',() => {
        const RestoreButton = screen.getByRole('button', { name:'Restore'}) as HTMLButtonElement

        fireEvent.click(RestoreButton)

        expect(RestoreMock).toBeCalled()
    })

    it('should call ClearTrash func when ClearTrash button clicked',() => {
        const ClearTrashButton = screen.getByRole('button', { name:'Clear'}) as HTMLButtonElement

        fireEvent.click(ClearTrashButton)

        expect(ClearTrashMock).toBeCalled()
    })
});