using BigExcelCreator.ClassAttributes;
using BigExcelCreator.Enums;

public class Product
{
    [ExcelIntegerValidator(1, ValidatorOperator.Between)]
    public int Quantity { get; set; }
}
