import { ErrorPage } from "components/modules/ErrorPage";
import { isNoteTagDoesNotExistError } from "libs/errors";
import * as constants from "libs/constants";

export function NoteTagPageError({ error }: { error: Error }) {
  if (isNoteTagDoesNotExistError(error)) {
    return <ErrorPage errorMsg="Note Tag does not exist" />;
  }
  return <ErrorPage errorMsg={constants.ERROR_MESSAGE_DEFAULT} />;
}
