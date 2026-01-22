import CaseDataHelper from '../../../../../helpers/case-data-helper';
import { ClaimantDefendantPartyType } from '../../../../../models/claimant-defendant-party-types';
import { Party } from '../../../../../models/partys';

export const subheadings = { 
    label: (claimantParty: Party, claimantPartyType: ClaimantDefendantPartyType) =>
          `Claimant: ${CaseDataHelper.buildClaimantAndDefendantData(claimantParty, claimantPartyType).partyName}`,
    detailsUpdate: 'Do you have a signed order from a judge?' };

export const radioButtons = {


};
