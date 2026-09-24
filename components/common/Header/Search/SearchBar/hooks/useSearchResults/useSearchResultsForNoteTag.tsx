import { graphql, useFragment } from "react-relay";
import { ClipboardDocumentListIcon } from "@heroicons/react/24/outline";

import {
  SearchResultsForCategory,
  HeaderTextContainer,
  FooterTextContainer,
} from "../../SearchBar.utils";
import * as paths from "libs/paths";
import { useSearchResultsForNoteTagFragment_searchResult$key } from "libs/types/__generated__/useSearchResultsForNoteTagFragment_searchResult.graphql";

export const NOTE_TAG_SEARCH_RESULT_CATEGORY_NAME = "Note Tags";

const useSearchResultsForNoteTagQueryGRAPHQL = graphql`
  fragment useSearchResultsForNoteTagFragment_searchResult on SearchResult {
    note_tag {
      note_tag
      number_of_notes
    }
  }
`;
export function useSearchResultsForNoteTag({
  searchKey,
}: {
  searchKey: Nullable<useSearchResultsForNoteTagFragment_searchResult$key>;
}): Nullable<SearchResultsForCategory> {
  const searchData = useFragment(
    useSearchResultsForNoteTagQueryGRAPHQL,
    searchKey
  );
  const note_tag = searchData?.note_tag;

  if (note_tag) {
    return {
      categoryName: NOTE_TAG_SEARCH_RESULT_CATEGORY_NAME,
      results: [
        {
          id: note_tag.note_tag.toString(),
          icon: ClipboardDocumentListIcon,
          headerComponent: (
            <HeaderTextContainer>{note_tag.note_tag}</HeaderTextContainer>
          ),
          footerComponent: (
            <FooterTextContainer>
              {note_tag.number_of_notes}{" "}
              {note_tag.number_of_notes === 1 ? "note" : "notes"}
            </FooterTextContainer>
          ),
          routeUrl: paths.note_tag(note_tag.note_tag.toString()),
        },
      ],
    };
  }

  return null;
}
