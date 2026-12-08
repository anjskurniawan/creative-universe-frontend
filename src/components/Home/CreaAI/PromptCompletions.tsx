import { InsertTextMenuItem, InsertTokenMenuItem } from "@react-spectrum/ai";
import { contexts, commands } from "./prompt.data";
import { contextToken } from "./prompt.utils";

export function renderCompletions(filterValue: string, valueType: string | null) {
  const query = filterValue.slice(1).toLowerCase();
  if (filterValue.startsWith("@") && (!valueType || valueType === "context")) {
    return contexts.filter(context => context.label.toLowerCase().includes(query)).map(context => (
      <InsertTokenMenuItem key={context.id} id={context.id} token={contextToken(context)}>
        {context.label}
      </InsertTokenMenuItem>
    ));
  }
  if (filterValue.startsWith("/") && !valueType) {
    return commands.filter(command => command.id.includes(query)).map(command => (
      <InsertTextMenuItem key={command.id} id={command.id} text={command.text}>
        {command.label}
      </InsertTextMenuItem>
    ));
  }
  return null;
}

