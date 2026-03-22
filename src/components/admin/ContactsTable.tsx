import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const contacts = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    company: "Example Inc.",
    stage: "Lead",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    company: "Another Co.",
    stage: "Qualified",
  },
]

export function ContactsTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Company</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Stage</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {contacts.map((contact) => (
          <TableRow key={contact.id}>
            <TableCell>{contact.name}</TableCell>
            <TableCell>{contact.company}</TableCell>
            <TableCell>{contact.email}</TableCell>
            <TableCell>{contact.stage}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
