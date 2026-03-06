- in Campaigns, do not type budget. the campaign should have different campaigns displayed as cards with text and description in a grid view
  - initially they should be empty.
  - but user can click on add new campaign and follow simple steps
  - when user clicks, first open a modal where user can select an available template
  - e.g., they can select "Product Marketting" or "Upcoming Event" etc.
  - in each template, there should be some settings that user can make after selecting. by answering a set of questinos
    - e.g., for upcoming event, ask user wants to publish posts weekly etc.
    - select / de-select different options. e.g., they want social media posts, or also want to add details for bot to answer user's questins from that knowledge, they can also add links to include in post details. write label, url and details on what this link should be used in this campaign for.
    - or they can just go in custom and type in title and details themselves on how it will work
    - make sure that questinos are answered in text usually. allow a checklist below, and ask user a list on top in singe text input
      - e.g., that list says they need to tell title, frequency, etc. some optional some required
      - as they type, it should update in live
      - later during development, we shall add an LLM validator
      - but for now, you can just update list as user types. e.g., after 5 words, make one item in list counted
      - this list should be small
      - and belw text
      - so that as user types, they can see live
      - if a validation is missing
      - it will be displayed as a toast alert (Notistack) on click
      - if all pass, then it will proceed and add it.
- user cannot create templates, they can only select available templates for campaign (that has questions and answer) or make custon (in plain text)
- this was first step of wizard
- in next step, user will be displayed with a preview of 3 items, they can select what they like
  - then they can select "further enrich" to display 3 more previews on same page (after a light loader that mimics processing)
  - once they finalize, they can click select in order to go with thse style of campaigns
  - after that, they will be displayed with a filled table
  - displaying details that this post will be posted x times a week or month etc
  - it will start from x time (that user can change)
  - and it will end at y time (that user can also change)
  - also if it is target based, in stop, type that sentence. like "if 10k users viewed these posts" etc.
  - then, a textual description by AI or a shrot summary of complete campaign
  - next page will show cards. that user can select / de-select. displaying where to run this post. items that are not integrated by user will be disabled. others user can select. e.g., instagram, facebook, etc.
- in last step, it will ask user to enable this campaign now or just save
- and it will end

that's all

keep a nice plan to make this modal

add smooth movements and nice experice.

you can add basic transitions on steps, etc.

also display those loaders like behavior that displays smooth background animation for lading thse cntents

and replaces loader with contents actually.

make all changes accordingly now.
