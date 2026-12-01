using BigExcelCreator.ClassAttributes;
using BigExcelCreator.Enums;

public class Product
{
    [ExcelIntegerValidator(1, ValidatorOperator.Between, secondOperand: 100)]
    public int Quantity { get; set; }
}
