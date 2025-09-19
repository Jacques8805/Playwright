import {test} from '@playwright/test';
import { PractiseHome } from '../../pages/Practice/PractiseHome';
import { GetByRole } from '../../pages/Practice/GetByRole';
import { GetByText } from '../../pages/Practice/GetByText';
import { GetByLabel } from '../../pages/Practice/GetByLabel';

test ('To test different types of locators', async({page}) => {
    const practiseHome = new PractiseHome(page);
    const getByRole = new GetByRole(page);
    const getByText = new GetByText(page);
    const getByLabel = new GetByLabel(page);

    //Go to site
    await practiseHome.goto();

    //Interact via getByRole()
    await getByRole.getByRoleButtons();
    await getByRole.getByRoleFormsE('Jacques');
    await getByRole.getByRoleNav();
    await getByRole.gerByRoleAlert();

    //Interact via getByText()
    await getByText.getByText();

    //Interact via getByLabel()
    await getByLabel.getByLabel('email@email.com', 'password@222', '55');
})
