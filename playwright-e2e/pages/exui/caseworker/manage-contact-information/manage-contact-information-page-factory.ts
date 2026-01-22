import BasePageFactory from '../../../../base/base-page-factory';
import EventSummaryFragment from '../../fragments/event-summary/event-summary-fragment.ts';
import PartySelectionSpecPage from './party-selection/party-selection-spec-page.ts';
import PartySelection1v2DSSpecPage from './party-selection/party-selection-1v2DS-spec-page.ts';
import PartySelection1v2SSSpecPage from './party-selection/party-selection-1v2SS-spec-page.ts';
import PartySelection2v1SpecPage from './party-selection/party-selection-2v1-spec-page.ts';
import PartySelectionPage from './party-selection/party-selection-page';
import PartySelection1v2DSPage from './party-selection/party-selection-1v2DS-page';
import PartySelection1v2SSPage from './party-selection/party-selection-1v2SS-page';
import PartySelection2v1Page from './party-selection/party-selection-2v1-page';
import ManageContactInformationSubmitPage from './manage-contact-information-submit/manage-contact-information-submit-page';

export default class manageContactInformationPageFactory extends BasePageFactory {
  

    // spec journeys
  get PartySelectionSpecPage() {
    return new PartySelectionSpecPage(this.page);
  }

  get PartySelection1v2DSSpecPage() {
      return new PartySelection1v2DSSpecPage(this.page);
  }

  get PartySelection1v2SSSpecPage() {
      return new PartySelection1v2SSSpecPage(this.page);
  }

  get PartySelection2v1SpecPage() {
      return new PartySelection2v1SpecPage(this.page);
  }

  // unspec journeys
  get PartySelectionPage() {
      return new PartySelectionPage(this.page);
  }

  get PartySelection1v2DSPage() {
      return new PartySelection1v2DSPage(this.page);
  }

  get PartySelection1v2SSPage() {
      return new PartySelection1v2SSPage(this.page);
  }

  get PartySelection2v1Page() {
      return new PartySelection2v1Page(this.page);
  }



  get ManageContactInformationSubmitPage() {
       const eventSummaryFragment = new EventSummaryFragment(this.page);
      return new ManageContactInformationSubmitPage(this.page, eventSummaryFragment);
  }

}
